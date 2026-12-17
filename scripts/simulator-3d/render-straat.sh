#!/bin/zsh
# Renders the street around the shared 3D house (src/huis3d) and writes the webp files
# into public/simulator/straat. One street picture serves both the drying simulator
# (bouwdroger) and the damp simulator (Vernast-v2.0, via `npm run huis3d:sync`).
#
#   scripts/simulator-3d/render-straat.sh rijwoning 7.5            # 1950–1990
#   scripts/simulator-3d/render-straat.sh rijwoning 7.5 voor1950   # with neighbours of that period
#   scripts/simulator-3d/render-straat.sh alles                    # every type, width and period
#   scripts/simulator-3d/render-straat.sh rijwoning 7.5 na1990 1   # the two neighbours on the camera side cut open at the ground floor
#   scripts/simulator-3d/render-straat.sh appartementen            # the 18 apartment streets
#   scripts/simulator-3d/render-straat.sh appartementen-na1990     # the modern apartment block (2)
#   scripts/simulator-3d/render-straat.sh doorsnede                # every cut street the simulators use
#   HOEK=vl scripts/simulator-3d/render-straat.sh halfopen 8 na1990 # from another corner (vl, ar, al)
#   scripts/simulator-3d/render-straat.sh hoeken                   # every corner the damp simulator turns to
# (periode "" = 1950–1990, e.g. `render-straat.sh halfopen 8 "" 2`)
#
# Needs Blender (/Applications/Blender.app) and ImageMagick (magick). Poly Haven assets and
# the PNG output live outside the repo, in ~/Blender/huis3d (see ~/Blender/LEESMIJ.md).
# One render takes 4–10 minutes at 2800×2000 with 40 samples.
set -u
REPO=${0:A:h:h:h}
BLENDER=${BLENDER:-/Applications/Blender.app/Contents/MacOS/Blender}
ASSETS=${ASSETS:-$HOME/Blender/huis3d/polyhaven}
PNG=${PNG:-$HOME/Blender/huis3d/renders}
WEBP=$REPO/public/simulator/straat
mkdir -p $PNG/logs

render() { # woning breedte [periode] [snede]; HOEK uit de omgeving (vr als ze leeg is)
  local woning=$1 breedte=$2 periode=${3:-} snede=${4:-} hoek=${HOEK:-vr}
  [[ $hoek == vr ]] && hoek=
  local lagen=; [[ $woning == appartement ]] && lagen=-l${BOUWLAGEN:-1}
  local naam=$woning-b$(python3 -c "print(round($breedte*10))")$lagen${periode:+-$periode}${snede:+-snede$snede}${hoek:+-$hoek}
  local t0=$(date +%s)
  ASSETS=$ASSETS OUT=$PNG WONING=$woning BREEDTE=$breedte PERIODE=$periode SNEDE=$snede HOEK=$hoek BOUWLAGEN=${BOUWLAGEN:-1} RESX=2800 RESY=2000 SAMPLES=40 \
    $BLENDER -b -P $REPO/scripts/simulator-3d/straat.py > $PNG/logs/$naam.log 2>&1
  if ! grep -q "KLAAR" $PNG/logs/$naam.log; then echo "FOUT $naam (zie $PNG/logs/$naam.log)"; return 1; fi
  for laag in achter voor; do
    # groot en klein als AVIF (hier de helft van de bytes van WebP); de mini blijft WebP, het vangnet dat elke browser leest.
    magick $PNG/$naam-$laag.png -quality 50 $WEBP/$naam-$laag.avif
    magick $PNG/$naam-$laag.png -resize 1750x1250 -quality 55 $WEBP/$naam-$laag-klein.avif
    magick $PNG/$naam-$laag.png -resize 875x625 -quality 72 -define webp:alpha-quality=75 $WEBP/$naam-$laag-mini.webp
  done
  # A corner of its own: into the fixed list the simulator reads (bestanden.ts), only now that
  # its files are there, so it never asks for one that is not.
  if [[ -n $hoek && -z $snede ]]; then
    python3 - $REPO/src/huis3d/3d/bestanden.ts $naam <<'PY'
import sys
p, naam = sys.argv[1], sys.argv[2]
s = open(p).read()
if f'"{naam}"' not in s:
    s = s.replace("  // STRAAT_HOEKEN_LIJST\n", f'  // STRAAT_HOEKEN_LIJST\n  "{naam}",\n', 1)
    open(p, "w").write(s)
PY
  fi
  echo "KLAAR $naam in $(( $(date +%s) - t0 ))s"
}

if [[ ${1:-} == alles ]]; then
  # Every width (BREEDTES in src/huis3d/woning.ts) at 1950–1990; the other periods only at
  # the width the damp simulator draws (src/components/vocht3d/huisPlan.ts in Vernast-v2.0).
  for b in 5 5.5 6 6.5 7 7.5 8 8.5 9; do render rijwoning $b; done
  for b in 6 6.5 7 7.5 8 8.5 9 9.5 10; do render halfopen $b; done
  for b in 8 8.5 9 9.5 10 10.5 11 11.5 12; do render open $b; done
  for p in voor1950 na1990; do render rijwoning 7.5 $p; render rijwoning 6 $p; render halfopen 8 $p; render open 10 $p; done
  echo "ALLES KLAAR (appartementen: WONING=appartement BOUWLAGEN=1|2, zie straat.py)"
elif [[ ${1:-} == appartementen ]]; then
  # The unit on the ground floor (l1) and on the first floor (l2), at every width the
  # simulators draw an apartment: 18 renders.
  for b in 7 7.5 8 8.5 9 9.5 10 10.5 11; do
    for l in 1 2; do BOUWLAGEN=$l render appartement $b; done
  done
  echo "APPARTEMENTEN KLAAR"
elif [[ ${1:-} == appartementen-na1990 ]]; then
  # The modern block (straat.py MODERN: white render, dark plinth and stair cores) around a
  # new-build unit, at the one width the drying simulator draws it (NIEUWBOUW_BREEDTES).
  for l in 1 2; do BOUWLAGEN=$l render appartement 9 na1990; done
  echo "APPARTEMENTEN NA1990 KLAAR"
elif [[ ${1:-} == doorsnede ]]; then
  # The cut streets (SNEDE in straat.py) the simulator blends to while the house opens: per
  # storey (1 = ground floor, 2 = first floor), period and corner. Only a row house has a
  # neighbour on the camera side; at the widths the damp simulator draws, the corners at 7.5 as in
  # `hoeken`: 30 renders, the ones seen most first. Without one, the simulator keeps the whole
  # street (fallback), so a batch can come in parts. COMMIT=1 commits and pushes every finished
  # render; VANAF=<file> skips those already newer than that file, to go on after a stop.
  for s in 1 2; do
    for hb in "vr 7.5" "vl 7.5" "vr 6" "ar 7.5" "al 7.5"; do
      h=${hb% *} b=${hb#* }
      for p in voor1950 "" na1990; do
        nm=rijwoning-b$(python3 -c "print(round($b*10))")${p:+-$p}-snede$s; [[ $h != vr ]] && nm=$nm-$h
        if [[ -n ${VANAF:-} && $WEBP/$nm-voor-mini.webp -nt $VANAF ]]; then echo "AL ER $nm"; continue; fi
        HOEK=$h render rijwoning $b "$p" $s || continue
        if [[ -n ${COMMIT:-} ]]; then
          git -C $REPO add $WEBP/$nm-achter* $WEBP/$nm-voor* && git -C $REPO commit -qm "feat(straat): render $nm" && git -C $REPO push -q
        fi
      done
    done
  done
  echo "DOORSNEDE KLAAR"
elif [[ ${1:-} == hoeken ]]; then
  # The other three corners (HOEK in straat.py), at the widths and periods the damp simulator
  # draws: 27 renders. A street a corner lacks falls back to the mirrored front-right picture
  # (STRAAT_HOEKEN in src/huis3d/3d/bestanden.ts lists what is there), so a batch can come in
  # parts. With COMMIT=1 every finished render is committed and pushed at once, so the work
  # survives a power cut; one that is already there is skipped.
  for h in vl ar al; do
    for p in "" voor1950 na1990; do
      for wb in "rijwoning 7.5" "halfopen 8" "open 10"; do
        nm=${wb% *}-b$(python3 -c "print(round(${wb#* }*10))")${p:+-$p}-$h
        if [[ -f $WEBP/$nm-achter.avif && -f $WEBP/$nm-voor-mini.webp ]]; then echo "AL ER $nm"; continue; fi
        HOEK=$h render ${=wb} "$p" || continue
        if [[ -n ${COMMIT:-} ]]; then
          git -C $REPO add $WEBP/$nm-* $REPO/src/huis3d/3d/bestanden.ts && git -C $REPO commit -qm "feat(straat): render $nm" && git -C $REPO push -q
        fi
      done
    done
  done
  echo "HOEKEN KLAAR"
else
  render "$@"
fi

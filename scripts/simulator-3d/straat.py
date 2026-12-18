"""
De straat rond de droogsimulator-woning, gerenderd in Blender (Cycles).

Waarom een render en geen live 3D: gras, een beukenhaag en bomen zien er pas echt
uit met gescande modellen, echte blaadjes en echt licht, en dat is op een gsm in
three.js niet te betalen. De camera van de simulator is orthografisch en kijkt
altijd uit dezelfde hoek (KIJK = (1,1,1) in three.js), dus een render uit exact
die hoek past pixel op pixel achter de live woning. IsoHouse3D zet het beeld op
een vlak loodrecht op de kijkrichting; zoomen en schuiven doet het dan vanzelf mee.

De straat is opgebouwd uit percelen, zoals een echte verkaveling: elk huis heeft
een voortuin met pad, haag en (behalve bij rijwoningen) een oprit, en een
achtertuin met terras, tuinschermen, een achterhaag, een tuinhuis en een boom.
Op ongeveer twee op drie opritten staat een auto, procedureel gebouwd (Poly Haven heeft
geen auto's), net als de struiken in de borders.
Daarachter ligt weiland met een bomenrij. Alle buren delen één bouwstijl met de
live woning: dezelfde baksteen in nauwe tinten, donkere pannen, witte ramen en
dezelfde goot- en nokhoogte, zodat de rij leest als één straat.

Twee lagen per woningtype en breedte:
  achter: alles. Komt achter de woning.
  voor:   alleen wat de woning kan overlappen (zie `sorteer_voor`). De rest is
          holdout, dus doorzichtig. Komt vóór de woning en vervaagt als ze opengaat.

Gebruik: scripts/simulator-3d/render-straat.sh (rendert en zet de webp's meteen in
public/simulator/straat). Rechtstreeks, met de assets van Poly Haven (CC0) buiten de repo:
  ASSETS=~/Blender/huis3d/polyhaven OUT=~/Blender/huis3d/renders WONING=halfopen BREEDTE=8 \\
    blender -b -P scripts/simulator-3d/straat.py

BREEDTE is de gevelbreedte van de live woning (src/huis3d/woning.ts: BREEDTES); de
uitvoer heet {WONING}-b{BREEDTE*10}[-{PERIODE}]-achter.png en -voor.png. Het huis en
deze straat delen de droogsimulator en de vochtsimulator (Vernast-v2.0): src/huis3d.

Assen: three.js (x, y omhoog, z naar de straat) = Blender (x, -z, y). De woning
staat op x 0..w, z 0..l; de voorgevel kijkt naar +z.

WONING=appartement (BOUWLAGEN=1 of 2) zet de live unit in een appartementsgebouw
in een stedelijke straat: zie de sectie "appartement" onderaan. De unit is de
hoekunit rechts-vooraan op de bovenste verdieping, met twee bouwlagen eronder.
Alles wat de camera tussen haar en de kijker kan zetten (rechts, vóór, boven)
blijft daardoor leeg of laag. In dit script staat de straat op y = 0 en de vloer
van de unit op YU = 2·FH; de camera mikt op dezelfde plek als in de app, waar de
unit op y = 0 staat. Uitvoer: appartement-b90-l{BOUWLAGEN}-achter.png en -voor.png.

ROUW=1 bouwt alleen de volumes in grijs, zonder planten (snelle controle).
CONTROLE=1 tekent de live doos van de unit als rood draadmodel in de achterlaag,
om de uitlijning met een screenshot uit de app te vergelijken.

Herkomst: alle geometrie is in dit script gemodelleerd. Van Poly Haven (CC0,
polyhaven.com) komen de texturen leafy_grass en asphalt_02 en de modellen
island_tree_01/02/03, tree_small_02, shrub_01..04 en outdoor_table_chair_set_01.
Baksteen en dakpannen zijn de eigen tegels uit public/simulator/3d.
"""
import math
import os
import random

import bpy
from mathutils import Matrix, Vector

ASSETS = os.environ["ASSETS"]
OUT = os.environ["OUT"]
WONING = os.environ.get("WONING", "halfopen")
SAMPLES = int(os.environ.get("SAMPLES", "64"))
RES = (int(os.environ.get("RESX", "3500")), int(os.environ.get("RESY", "2500")))
SCHAAL = float(os.environ.get("SCHAAL", "56"))  # ortho breedte in meter
REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

# Zelfde maten als src/huis3d/woning.ts (WONING) en src/huis3d/maten.ts.
WONINGEN = {"rijwoning": (6, 10, 2), "halfopen": (8, 10, 1), "open": (10, 11, 0), "appartement": (9, 10, 0)}
W, L, BUREN = WONINGEN[WONING]
# De buren krijgen de standaardbreedte van het type, niet die van de live woning: anders
# werd bij een andere vloeroppervlakte (de schuif) elk buurhuis mee breder en schoof de
# hele straat, ook links en aan de overkant.
W0 = W
if os.environ.get("BREEDTE"):
    W = float(os.environ["BREEDTE"])
APP = WONING == "appartement"
ROUW = bool(os.environ.get("ROUW"))
CONTROLE = bool(os.environ.get("CONTROLE"))
BOUWLAGEN = int(os.environ.get("BOUWLAGEN", "1"))
PERIODE = os.environ.get("PERIODE", "")
assert PERIODE in ("", "voor1950", "na1990"), PERIODE
# Een appartement bestaat in 1950–1990 (baksteen) en na 1990 (het moderne blok, MODERN).
assert not (WONING == "appartement" and PERIODE == "voor1950"), "appartement: geen voor1950"
# SNEDE=1|2: the same street with the two neighbours on the camera side cut flat at the height of the
# live house's own cut walls (1 = ground floor, 2 = first floor), like an architect's section
# (doorsnijden). The simulator blends to it while the live house opens (straat.tsx): before,
# the neighbours stood at full height beside the opened house and their roofs hid its rooms
# (Brent 04-12-2026). Trees, cars and hedges stay as they are.
SNEDE = int(os.environ.get("SNEDE", "0") or 0)
assert SNEDE in (0, 1, 2), SNEDE
# HOEK: the corner the camera looks from, as in the damp simulator (IsoHouse3D: hoekAz).
# vr = front right (the drying simulator's only corner), vl front left, ar back right, al back
# left. Before, the app showed the front-right render mirrored for the other corners
# (straat.tsx: spiegel): the neighbour of a semi-detached house then stood on the wrong side.
HOEK = os.environ.get("HOEK", "vr") or "vr"
assert HOEK in ("vr", "vl", "ar", "al"), HOEK
SX = -1 if HOEK[1] == "l" else 1  # the camera's side along x: +1 right of the house, -1 left
SZ = -1 if HOEK[0] == "a" else 1  # along z: +1 in front (the street), -1 behind (the gardens)
# The apartment is laid out for front right only: it keeps the camera side empty.
assert HOEK == "vr" or WONING != "appartement", "HOEK alleen voor rijwoning, halfopen en open"
# A semi-detached house has its one attached neighbour on the left: only from a left corner does
# it stand in front (Brent 18-12-2026).
assert not SNEDE or WONING == "rijwoning" or (WONING == "halfopen" and SX < 0), "SNEDE alleen voor rijwoning, en halfopen vanaf links"
NAAM = f"{WONING}-b{round(W * 10)}" + (f"-l{BOUWLAGEN}" if APP else "") + (f"-{PERIODE}" if PERIODE else "") + (f"-snede{SNEDE}" if SNEDE else "") + (f"-{HOEK}" if HOEK != "vr" else "")
T, FH = 0.24, 2.9
# Vloer van de live unit boven de straat: twee bouwlagen eronder (IsoHouse3D: het spook-blok).
YU = 2 * FH if APP else 0.0
OV = 0.35  # dakoversteek, zoals IsoHouse3D
# Bouwperiode van de straat (de vochtsimulator, Vernast-v2.0: bouwstijl per bouwjaar).
# Leeg = 1950–1990, de straat van de droogsimulator. De buren krijgen de stijl van de
# live woning in die periode: hun daken sluiten aan op het hare, dus de dakhelling
# moet exact dezelfde zijn (maten.ts: nokHoogte).
# maten.ts: nokHoogte("zadeldak", l, periode). Voor 1950 steil (± 45°), na 1990 ± 40°.
NOK = min(L * 0.5, 5.2) if PERIODE == "voor1950" else min(L * 0.42, 4.6) if PERIODE == "na1990" else min(L * 0.38, 4.2)
D = L + 2 * T  # diepte van een huis, buitenwerks
LAGEN = 2

# Straatprofiel vanaf de voorgevel.
F = L + T
# Een rijwoning parkeert in de voortuin (geen zijstrook), dus die is diep genoeg voor een auto.
TUIN = 5.6 if BUREN == 2 else 4.2
VOETPAD, BOORD, FIETS, RIJWEG = 1.6, 0.15, 1.3, 5.6
# In de stad staat het gebouw op de rooilijn: een smalle strook tegels en
# plantvakken voor de gevel, een breder voetpad en een parkeerstrook langs de rijweg.
PARK = 0.0
if APP:
    TUIN, VOETPAD, PARK = 1.6, 2.2, 2.1
ACHTER = 15.0  # diepte van de achtertuin
PAD0 = F + TUIN
BOORD0 = PAD0 + VOETPAD
PARK0 = BOORD0 + BOORD
FIETS0 = PARK0 + PARK
WEG0 = FIETS0 + FIETS
WEG1 = WEG0 + RIJWEG
FIETS1 = WEG1 + FIETS
PARK1 = FIETS1 + PARK
BOORD1 = PARK1 + BOORD
PAD1 = BOORD1 + VOETPAD
EIND = TUIN + D + ACHTER  # van de rand van het voetpad tot de achterhaag
X0, X1, Z0, Z1 = -80, W + 80, -70, PAD1 + 70
# Midden van de voordeur van de live woning langs x. huis3d/woning.ts zet die van een
# open woning in het midden van de gevel (w/2 ± 0.45), elders tegen de linkergevel
# (0.25..1.15). Het pad naar de deur volgt deze waarde.
DEUR = W / 2 if WONING == "open" else 0.7
OPRIT_B, ZIJ = 3.0, 3.6
OPRIT_R = 2.7  # parkeerplek in de voortuin van een rijwoning  # breedte van een oprit, en de strook naast het huis waarin ze ligt

random.seed(4)


def zaad(*sleutel):
    """Zet de toeval vast op één plek in de straat. Eén doorlopende reeks voor alles liet
    bij elke andere breedte alle bomen, struiken en tuinhuisjes verspringen: een bredere
    woning plaatst een paar struiken meer, en alles daarna kreeg andere getallen."""
    random.seed("|".join(str(k) for k in sleutel))


def V(x, y, z):
    return Vector((x, -z, y))


def zs(kant, s):
    """Afstand `s` vanaf de rand van het voetpad, het perceel in, naar z.
    kant +1 is de kant van de live woning, -1 de overkant."""
    return PAD0 - s if kant > 0 else PAD1 + s


def zr(kant, s0, s1):
    a, b = zs(kant, s0), zs(kant, s1)
    return min(a, b), max(a, b)


# ───────────────────────── scène ─────────────────────────

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = "CYCLES"
sc.cycles.samples = SAMPLES
sc.cycles.use_denoising = True
sc.render.film_transparent = True
sc.render.resolution_x, sc.render.resolution_y = RES
sc.render.image_settings.file_format = "PNG"
sc.render.image_settings.color_mode = "RGBA"
sc.view_settings.view_transform = "AgX"
for look in ("AgX - Medium High Contrast", "Medium High Contrast", "AgX - Punchy"):
    try:
        sc.view_settings.look = look
        break
    except TypeError:
        pass
try:
    prefs = bpy.context.preferences.addons["cycles"].preferences
    prefs.compute_device_type = "METAL"
    prefs.get_devices()
    for d in prefs.devices:
        d.use = True
    sc.cycles.device = "GPU"
except Exception as e:  # noqa: BLE001
    print("geen GPU:", e)

col_achter = bpy.data.collections.new("achter")
col_voor = bpy.data.collections.new("voor")
sc.collection.children.link(col_achter)
sc.collection.children.link(col_voor)


def link(o, voor=False):
    for c in o.users_collection:
        c.objects.unlink(o)
    (col_voor if voor else col_achter).objects.link(o)
    return o


# ───────────────────────── materialen ─────────────────────────

def img(path, data=False):
    im = bpy.data.images.load(path, check_existing=True)
    if data:
        im.colorspace_settings.name = "Non-Color"
    return im


def srgb(h):
    h = h.lstrip("#")
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4 for v in c)


def vermenigvuldig(nt, kleur_, tint):
    mix = nt.nodes.new("ShaderNodeMix")
    mix.data_type = "RGBA"
    mix.blend_type = "MULTIPLY"
    mix.inputs["Factor"].default_value = 1.0
    nt.links.new(kleur_, mix.inputs[6])
    mix.inputs[7].default_value = (*tint, 1)
    return mix.outputs[2]


def pbr(naam, map_, maat, tint=None):
    """Poly Haven-materiaal, `maat` meter per tegel, op objectcoördinaten."""
    m = bpy.data.materials.new(naam)
    m.use_nodes = True
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = (1 / maat, 1 / maat, 1 / maat)
    nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
    d = nt.nodes.new("ShaderNodeTexImage")
    d.image = img(f"{ASSETS}/{map_}/Diffuse.jpg")
    nt.links.new(mp.outputs["Vector"], d.inputs["Vector"])
    kleur_ = d.outputs["Color"]
    if tint:
        kleur_ = vermenigvuldig(nt, kleur_, tint)
    nt.links.new(kleur_, bsdf.inputs["Base Color"])
    r = nt.nodes.new("ShaderNodeTexImage")
    r.image = img(f"{ASSETS}/{map_}/Rough.jpg", True)
    nt.links.new(mp.outputs["Vector"], r.inputs["Vector"])
    nt.links.new(r.outputs["Color"], bsdf.inputs["Roughness"])
    # Reliëf via bump op de diffuse, niet via de normal map: deze vlakken hebben geen
    # UV-map, dus een tangent-space normal map heeft geen raaklijnen, en een deel van
    # de rijweg renderde pikzwart.
    bw = nt.nodes.new("ShaderNodeRGBToBW")
    nt.links.new(d.outputs["Color"], bw.inputs["Color"])
    bp = nt.nodes.new("ShaderNodeBump")
    bp.inputs["Strength"].default_value = 0.35
    bp.inputs["Distance"].default_value = 0.02
    nt.links.new(bw.outputs["Val"], bp.inputs["Height"])
    nt.links.new(bp.outputs["Normal"], bsdf.inputs["Normal"])
    return m


def tegel(naam, pad, rough=0.85, tint=None, reliëf=0.5):
    """Een tegel uit de simulator zelf (public/simulator/3d), op UV in meter, met reliëf."""
    m = bpy.data.materials.new(naam)
    m.use_nodes = True
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    t = nt.nodes.new("ShaderNodeTexImage")
    t.image = img(pad)
    kleur_ = t.outputs["Color"]
    if tint:
        kleur_ = vermenigvuldig(nt, kleur_, tint)
    nt.links.new(kleur_, bsdf.inputs["Base Color"])
    bsdf.inputs["Roughness"].default_value = rough
    bw = nt.nodes.new("ShaderNodeRGBToBW")
    nt.links.new(t.outputs["Color"], bw.inputs["Color"])
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = reliëf
    bump.inputs["Distance"].default_value = 0.01
    nt.links.new(bw.outputs["Val"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    return m


def kleur(naam, rgb, rough=0.6, metal=0.0):
    m = bpy.data.materials.new(naam)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*rgb, 1)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    return m


def stenen(naam, breed, hoog, kleuren, voeg, offset=0.5, voegmaat=0.006, ruis=0.25, bump=0.6):
    """Bestrating of planken met de brick-node: tegels, klinkers, tuinschermen."""
    m = bpy.data.materials.new(naam)
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    tc = nt.nodes.new("ShaderNodeTexCoord")
    br = nt.nodes.new("ShaderNodeTexBrick")
    br.offset = offset
    br.inputs["Scale"].default_value = 1.0
    br.inputs["Brick Width"].default_value = breed
    br.inputs["Row Height"].default_value = hoog
    br.inputs["Mortar Size"].default_value = voegmaat
    br.inputs["Color1"].default_value = (*srgb(kleuren[0]), 1)
    br.inputs["Color2"].default_value = (*srgb(kleuren[1]), 1)
    br.inputs["Mortar"].default_value = (*srgb(voeg), 1)
    nt.links.new(tc.outputs["Object"], br.inputs["Vector"])
    nz = nt.nodes.new("ShaderNodeTexNoise")
    nz.inputs["Scale"].default_value = 30
    nz.inputs["Detail"].default_value = 8
    mix = nt.nodes.new("ShaderNodeMix")
    mix.data_type = "RGBA"
    mix.blend_type = "OVERLAY"
    mix.inputs["Factor"].default_value = ruis
    nt.links.new(br.outputs["Color"], mix.inputs[6])
    nt.links.new(nz.outputs["Color"], mix.inputs[7])
    nt.links.new(mix.outputs[2], b.inputs["Base Color"])
    b.inputs["Roughness"].default_value = 0.85
    bp = nt.nodes.new("ShaderNodeBump")
    bp.inputs["Strength"].default_value = bump
    bp.inputs["Distance"].default_value = 0.01
    nt.links.new(br.outputs["Fac"], bp.inputs["Height"])
    nt.links.new(bp.outputs["Normal"], b.inputs["Normal"])
    return m


def ruw(naam, kleuren, schaal=8.0, bump=0.4):
    """Effen oppervlak met vlekken: houtschors in een border, EPDM op een tuinhuis."""
    m = bpy.data.materials.new(naam)
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    nz = nt.nodes.new("ShaderNodeTexNoise")
    nz.inputs["Scale"].default_value = schaal
    nz.inputs["Detail"].default_value = 10
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].color = (*srgb(kleuren[0]), 1)
    ramp.color_ramp.elements[1].color = (*srgb(kleuren[1]), 1)
    nt.links.new(nz.outputs["Fac"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], b.inputs["Base Color"])
    b.inputs["Roughness"].default_value = 0.95
    bp = nt.nodes.new("ShaderNodeBump")
    bp.inputs["Strength"].default_value = bump
    nt.links.new(nz.outputs["Fac"], bp.inputs["Height"])
    nt.links.new(bp.outputs["Normal"], b.inputs["Normal"])
    return m


BAKSTEEN = f"{REPO}/public/simulator/3d/baksteen.webp"
M = {
    "gras": pbr("gras", "leafy_grass", 2.0, tint=srgb("#6d8650")),
    "asfalt": pbr("asfalt", "asphalt_02", 4.0, tint=srgb("#8a8a8a")),
    "fietspad": pbr("fietspad", "asphalt_02", 4.0, tint=srgb("#d4705f")),
    "voetpad": stenen("voetpad", 0.3, 0.3, ("#9a958c", "#8a857d"), "#6c6862", offset=0.0, ruis=0.4),
    "pad": stenen("pad", 0.6, 0.6, ("#8a8b8b", "#7d7e7e"), "#5f6060", offset=0.0),
    "terras": stenen("terras", 0.6, 0.6, ("#cfc9bd", "#c3bdb1"), "#a19c92", offset=0.0),
    # Betonklinkers in halfsteens verband, zoals op bijna elke Vlaamse oprit.
    "oprit": stenen("oprit", 0.22, 0.11, ("#8e8b86", "#7f7c77"), "#62605c", voegmaat=0.004, ruis=0.35),
    "boord": kleur("boord", srgb("#a9a59e"), 0.8),
    "streep": kleur("streep", srgb("#eeede8"), 0.5),
    # Dezelfde baksteen als de live woning (IsoHouse3D: #f3e2d8 op baksteen.webp),
    # met drie nauwe tinten: een verkaveling uit één periode, niet vier bouwstijlen.
    "steen0": tegel("steen0", BAKSTEEN, 0.9, tint=srgb("#f2e6e0")),
    "steen1": tegel("steen1", BAKSTEEN, 0.9, tint=srgb("#e6d8d0")),
    "steen2": tegel("steen2", BAKSTEEN, 0.9, tint=srgb("#ecdcd0")),
    "steen3": tegel("steen3", BAKSTEEN, 0.9, tint=srgb("#ddd2cc")),
    "pannen": tegel("pannen", f"{REPO}/public/simulator/3d/dakpannen.webp", 0.5, tint=srgb("#b4b4b8")),
    "boei": kleur("boei", srgb("#2c2e31"), 0.6),
    "nokpan": kleur("nokpan", srgb("#26282b"), 0.5),
    "glas": kleur("glas", srgb("#33454f"), 0.05, 0.15),
    "kader": kleur("kader", srgb("#f4f1ec"), 0.32),
    "arduin": kleur("arduin", srgb("#4a4c4e"), 0.5),
    "deur": kleur("deur", srgb("#3b2a22"), 0.45),
    "paal": kleur("paal", srgb("#5d6266"), 0.45, 0.6),
    "bus": kleur("bus", srgb("#2d3034"), 0.4, 0.3),
    "lamp": kleur("lamp", srgb("#f3f0e6"), 0.15),
    "zink": kleur("zink", srgb("#a7adb1"), 0.32, 0.75),
    "scherm": stenen("scherm", 1.8, 0.145, ("#5b4737", "#544132"), "#2f251d", offset=0.0, voegmaat=0.004, ruis=0.3, bump=0.3),
    "paaltje": kleur("paaltje", srgb("#47382c"), 0.8),
    "tuinhuis": stenen("tuinhuis", 3.0, 0.14, ("#4a3d33", "#43372e"), "#251e18", offset=0.0, voegmaat=0.003, ruis=0.3, bump=0.3),
    "epdm": ruw("epdm", ("#26272a", "#2f3034"), 4.0, 0.1),
    "schors": ruw("schors", ("#3a2a1f", "#5a4130"), 22.0, 0.8),
}
STENEN = ["steen1", "steen0", "steen2", "steen3", "steen0", "steen2"]
# Appartementsgebouw: precies de tint van de live gevel, zodat render en unit één gevel zijn.
M["steenapp"] = tegel("steenapp", BAKSTEEN, 0.92, tint=srgb("#f3e2d8"))
M["zinkrand"] = kleur("zinkrand", srgb("#a7adb1"), 0.32, 0.75)  # IsoHouse3D "zink": de dakrand
M["alu"] = kleur("alu", srgb("#2b2d30"), 0.4, 0.5)  # donker aluminium schrijnwerk
M["poort"] = stenen("poort", 3.0, 0.5, ("#3a3c3f", "#36383b"), "#232426", offset=0.0, voegmaat=0.01, ruis=0.1, bump=0.4)
M["beton"] = kleur("beton", srgb("#b9b5ad"), 0.85)
# Hetzelfde grind als op het dak van de live unit (IsoHouse3D: grind.webp, periode 0,5 m).
M["grind"] = tegel("grind", f"{REPO}/public/simulator/3d/grind.webp", 0.95, tint=srgb("#a39a8c"))
M["balkonglas"] = kleur("balkonglas", srgb("#9fb4bd"), 0.05, 0.0)
M["balkonglas"].node_tree.nodes["Principled BSDF"].inputs["Transmission Weight"].default_value = 0.85
M["auto0"] = kleur("auto0", srgb("#4f5a66"), 0.25, 0.6)
M["auto1"] = kleur("auto1", srgb("#c9c9c6"), 0.25, 0.6)
M["auto2"] = kleur("auto2", srgb("#2b2c2e"), 0.25, 0.6)
M["auto3"] = kleur("auto3", srgb("#7a2a26"), 0.25, 0.6)
M["band"] = kleur("band", srgb("#1d1e20"), 0.8)
M["fietsrek"] = kleur("fietsrek", srgb("#8f9499"), 0.35, 0.8)

# De periode kleurt de buren zoals de live woning (IsoHouse3D: PERIODE_STIJL in periode.ts),
# met dezelfde nauwe tinten per huis: een straat uit één tijd.
PLEISTER = f"{REPO}/public/simulator/3d/pleister.webp"
if PERIODE == "voor1950":
    # Rode, genuanceerde baksteen; rode keramische pannen; wit geschilderd houten schrijnwerk.
    for i, t in enumerate(("#e3a48e", "#d8977f", "#df9f86", "#d29079")):
        M[f"steen{i}"] = tegel(f"steen{i}", BAKSTEEN, 0.9, tint=srgb(t))
    # Precies de pannen van de live woning (periode.ts: "#ff7860" × 1,5). De pannentegel is
    # donker: een tint boven 1 maakt hem lichter, net als in three.js.
    M["pannen"] = tegel("pannen", f"{REPO}/public/simulator/3d/dakpannen.webp", 0.55, tint=tuple(v * 1.5 for v in srgb("#ff7860")))
    M["nokpan"] = kleur("nokpan", srgb("#9a4530"), 0.55)
    M["deur"] = kleur("deur", srgb("#2f4a3a"), 0.45)
elif PERIODE == "na1990":
    # Witte crepi, één buur in lichte baksteen; antraciet pannen en schrijnwerk.
    for i, t in enumerate(("#f6f4f0", "#f0ede8", "#f4f1ec")):
        M[f"steen{i}"] = tegel(f"steen{i}", PLEISTER, 0.95, tint=srgb(t))
    M["steen3"] = tegel("steen3", BAKSTEEN, 0.9, tint=srgb("#ead9cc"))
    M["pannen"] = tegel("pannen", f"{REPO}/public/simulator/3d/dakpannen.webp", 0.5, tint=srgb("#7a7c80"))
    M["kader"] = kleur("kader", srgb("#2b2d30"), 0.35)
    M["deur"] = kleur("deur", srgb("#2b2d30"), 0.4)
    if WONING == "appartement":
        # Het moderne blok (MODERN): exact de crepi van de live unit (periode.ts na1990:
        # #eef1f4 op pleister.webp, IsoHouse3D roughness 0,97 en een zacht reliëf), een sokkel
        # in donkergrijze gevelsteen, trappenhallen in donkere baksteen, balkons in
        # lichtgrijs architectonisch beton.
        M["crepiapp"] = tegel("crepiapp", PLEISTER, 0.97, tint=srgb("#eef1f4"), reliëf=0.25)
        # De baksteentegel is zelf rood (gemiddeld lineair 0,331 / 0,186 / 0,135): een grijze
        # tint erover bleef bruin. Gedeeld door dat gemiddelde komt de gevel uit op de tint.
        gem = (0.331, 0.186, 0.135)
        grijs = lambda h: tuple(c / g for c, g in zip(srgb(h), gem))
        M["sokkel"] = tegel("sokkel", BAKSTEEN, 0.9, tint=grijs("#5a5b5e"))
        M["kernsteen"] = tegel("kernsteen", BAKSTEEN, 0.9, tint=grijs("#3f4043"))
        M["archbeton"] = kleur("archbeton", srgb("#c4c4c1"), 0.8)

if ROUW:
    # Grijze blokken: alleen volume en uitlijning beoordelen.
    grijs = kleur("grijs", (0.55, 0.55, 0.55), 0.8)
    donker = kleur("donkergrijs", (0.25, 0.25, 0.26), 0.8)
    for k in list(M):
        M[k] = donker if k in ("glas", "asfalt", "alu", "poort", "auto2", "band") else grijs


# ───────────────────────── geometrie ─────────────────────────

def mesh(naam, verts, faces, mat, uvs=None):
    me = bpy.data.meshes.new(naam)
    me.from_pydata([tuple(v) for v in verts], [], faces)
    if uvs:
        uvl = me.uv_layers.new()
        i = 0
        for f in me.polygons:
            for li in f.loop_indices:
                uvl.data[li].uv = uvs[i]
                i += 1
    me.materials.append(mat)
    o = bpy.data.objects.new(naam, me)
    sc.collection.objects.link(o)
    return link(o)


def vlak(naam, x0, z0, x1, z1, mat, y=0.0):
    x0, x1 = sorted((x0, x1))
    z0, z1 = sorted((z0, z1))
    return mesh(naam, [V(x0, y, z0), V(x1, y, z0), V(x1, y, z1), V(x0, y, z1)], [(0, 3, 2, 1)], mat)


BLOK_VLAKKEN = [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (2, 3, 7, 6), (0, 4, 7, 3), (1, 2, 6, 5)]


def live_uv(p, ax, per=(3.232, 1.984)):
    """UV zoals de live woning (geo.ts: wereldUv) in baksteenperiodes: gevels op x of
    z en de hoogte boven de vloer van de unit, vloeren op x/z. Zo lopen de lagen
    baksteen van de render en van de live gevel op dezelfde hoogte door. De crepi
    (na 1990) legt één pleistertegel per 1,5 m (IsoHouse3D: crepi.repeat 1/1,5) op
    dezelfde oorsprong: per=(1.5, 1.5), anders verspringt de korrel op de naad."""
    x, z, y = p[0], -p[1], p[2] - YU
    if ax == 2:
        return (x / per[0], z / per[1])
    return ((z if ax == 0 else x) / per[0], y / per[1])


def blok(naam, x0, x1, y0, y1, z0, z1, mat, bevel=0.0, uv_live=False, per=(3.232, 1.984)):
    """Een balk via de data-API: bpy.ops kost per aanroep een scène-update, en met
    een paar duizend blokken (ramen, palen, schermen) was dat minuten opbouwtijd."""
    x0, x1 = sorted((x0, x1))
    z0, z1 = sorted((z0, z1))
    bx, by, bz = (x0, x1), (-z1, -z0), (y0, y1)
    vs = [(bx[i & 1 ^ (i >> 1 & 1)], by[i >> 1 & 1], bz[i >> 2]) for i in range(8)]
    # UV per vlak uit de twee assen die het vlak opspannen, in baksteenperiodes.
    uvs = []
    for f in BLOK_VLAKKEN:
        a = [Vector(vs[k]) for k in f]
        nrm = (a[1] - a[0]).cross(a[2] - a[0])
        ax = max(range(3), key=lambda k: abs(nrm[k]))
        u_as, v_as = [k for k in range(3) if k != ax]
        uvs += [live_uv(p, ax, per) if uv_live else (p[u_as] / 3.232, p[v_as] / 1.984) for p in a]
    o = mesh(naam, vs, BLOK_VLAKKEN, mat, uvs=uvs)
    if bevel:
        b = o.modifiers.new("bevel", "BEVEL")
        b.width = bevel
        b.segments = 3
    return link(o)


def muur(naam, a, b, y0, y1, mat, per=(3.232, 1.984)):
    """Verticale muur van punt a (x,z) naar b (x,z), met UV in tegelperiodes."""
    (ax, az), (bx, bz) = a, b
    lng = math.hypot(bx - ax, bz - az)
    vs = [V(ax, y0, az), V(bx, y0, bz), V(bx, y1, bz), V(ax, y1, az)]
    u1, v0, v1 = lng / per[0], y0 / per[1], y1 / per[1]
    return mesh(naam, vs, [(0, 1, 2, 3)], mat, uvs=[(0, v0), (u1, v0), (u1, v1), (0, v1)])


def cilinder(naam, a, b, r, mat, n=16):
    """Cilinder van punt a naar punt b (three.js-coördinaten): goot, nok, lantaarnpaal."""
    pa, pb = V(*a), V(*b)
    rich = pb - pa
    bpy.ops.mesh.primitive_cylinder_add(vertices=n, radius=r, depth=rich.length, location=(pa + pb) / 2)
    o = bpy.context.active_object
    o.name = naam
    o.rotation_euler = rich.to_track_quat("Z", "Y").to_euler()
    o.data.materials.append(mat)
    bpy.ops.object.shade_smooth()
    return link(o)


OPENINGEN = []  # (as, vast, u0, u1, y0, y1, "raam" | "deur") per window and door, for SNEDE


class Gevel:
    """Een gevelvlak om ramen op te zetten: u loopt langs de gevel, d naar buiten."""

    def __init__(self, as_, vast, n):
        self.as_, self.vast, self.n = as_, vast, n

    def blok(self, naam, u0, u1, y0, y1, d0, d1, mat):
        a, b = self.vast + self.n * d0, self.vast + self.n * d1
        if self.as_ == "z":  # gevel evenwijdig met x, op z = vast
            return blok(naam, u0, u1, y0, y1, a, b, mat)
        return blok(naam, a, b, y0, y1, u0, u1, mat)

    def raam(self, u0, u1, y0, y1, dorpel=True, kader="kader", kalf=0.0, stijl=None):
        OPENINGEN.append((self.as_, self.vast, u0, u1, y0, y1, "raam"))
        self.blok("glas", u0, u1, y0, y1, 0, 0.015, M["glas"])
        # De latten stuiken tegen elkaar en overlappen nergens: in Blender 5.3 (Metal)
        # gaven de samenvallende vlakken van overlappende latten zwarte stippen in elke hoek.
        k = 0.07
        for a0, a1, b0, b1 in ((u0, u0 + k, y0, y1), (u1 - k, u1, y0, y1), (u0 + k, u1 - k, y0, y0 + k), (u0 + k, u1 - k, y1 - k, y1)):
            self.blok("kader", a0, a1, b0, b1, 0, 0.05, M[kader])
        if kalf:  # bovenlicht, zoals de ramen van de live unit
            self.blok("kader", u0 + k, u1 - k, y1 - kalf - 0.035, y1 - kalf + 0.035, 0, 0.05, M[kader])
        if (u1 - u0 > 1.1) if stijl is None else stijl:  # middenstijl zoals bij een draai-kipraam
            um = (u0 + u1) / 2
            self.blok("kader", um - 0.035, um + 0.035, y0 + k, y1 - (kalf + 0.035 if kalf else k), 0, 0.05, M[kader])
        if dorpel:
            self.blok("dorpel", u0 - 0.07, u1 + 0.07, y0 - 0.06, y0, 0, 0.09, M["arduin"])

    def deur(self, u0, u1):
        y0, y1 = 0.3, 2.45
        OPENINGEN.append((self.as_, self.vast, u0, u1, y0, y1, "deur"))
        self.blok("deur", u0, u1, y0, y1, 0, 0.03, M["deur"])
        for a0, a1, b0, b1 in ((u0 - 0.06, u0, y0, y1 + 0.06), (u1, u1 + 0.06, y0, y1 + 0.06), (u0, u1, y1, y1 + 0.06)):
            self.blok("deurkader", a0, a1, b0, b1, 0, 0.05, M["boei"])
        self.blok("stoep", u0 - 0.15, u1 + 0.15, 0, y0, 0, 0.4, M["arduin"])


def voorgevel_ramen(bw, van, tot, v, variant=0):
    """De ramen van een voorgevel van `bw` breed, met de voordeur van `van` tot `tot`
    (vanaf de linkerhoek): beneden deur, zijlicht en een breed leefruimteraam, boven
    een overloopraam en slaapkamerramen op hun eigen verdeling.
    Geeft (a0, a1, borstwering) per raam; de latei ligt voor alle ramen even hoog."""
    rechts = bw - tot >= van
    dc = (van + tot) / 2
    gaten = []
    if v == 0:
        z0 = tot + 0.18 if rechts else van - 0.18 - 0.36
        if (bw - (z0 + 0.36) if rechts else z0) >= 3.0:
            gaten.append((z0, z0 + 0.36, 0.25))
        rand = max([tot] + [g[1] for g in gaten]) if rechts else min([van] + [g[0] for g in gaten])
    else:
        gaten.append((dc - 0.3, dc + 0.3, 1.0))
        rand = dc + 0.3 if rechts else dc - 0.3
    s0, s1 = (rand + 0.5, bw - 0.4) if rechts else (0.4, rand - 0.5)
    span = s1 - s0
    if span < 0.8:
        return gaten
    if v == 0:
        tweede = span >= 5.4
        deel = span * 0.6 if tweede else span
        rb = min(2.6, max(min(2.0, deel - 0.4), deel * 0.7))
        c = s0 + deel / 2 if rechts else s1 - deel / 2
        gaten.append((c - rb / 2, c + rb / 2, 0.5))
        if tweede:
            c2 = s1 - (span - deel) / 2 if rechts else s0 + (span - deel) / 2
            gaten.append((c2 - 0.55, c2 + 0.55, 0.9))
        return gaten
    n = 1 if span < 3.0 else 2 if span < 6.4 else 3
    for k in range(n):
        c = s0 + span * (k + 0.5) / n
        rb = min((1.3, 1.0, 1.2)[(k + v - 1 + variant) % 3], span / n - 0.5)
        gaten.append((c - rb / 2, c + rb / 2, 0.9))
    return gaten


def periode_ramen(bw, van, tot, v, variant=0):
    """De voorgevelramen in de stijl van de periode; (a0, a1, borstwering) zoals voorgevel_ramen.
    Voor 1950: staande ramen op assen, boven ook een raam boven de deur (het burgerhuis).
    Na 1990: beneden één groot raam tot op de vloer, boven brede liggende ramen."""
    if not PERIODE:
        return voorgevel_ramen(bw, van, tot, v, variant)
    rechts = bw - tot >= van
    s0, s1 = (tot + 0.45, bw - 0.4) if rechts else (0.4, van - 0.45)
    span = s1 - s0
    gaten = []
    if PERIODE == "voor1950":
        if v > 0:
            dc = (van + tot) / 2
            gaten.append((dc - 0.45, dc + 0.45, 0.75))
        n = max(1, min(3, int(span // 1.8)))
        for k in range(n):
            c = s0 + span * (k + 0.5) / n
            gaten.append((c - 0.5, c + 0.5, 0.6 if v == 0 else 0.75))
        return gaten
    if v == 0:
        rb = min(3.4, span - 0.2)
        c = s0 + span / 2
        return [(c - rb / 2, c + rb / 2, 0.0)] if rb > 0.8 else []
    dc = (van + tot) / 2
    gaten.append((dc - 0.35, dc + 0.35, 0.55))
    n = 1 if span < 3.6 else 2
    for k in range(n):
        c = s0 + span * (k + 0.5) / n
        rb = min(2.0, span / n - 0.5)
        gaten.append((c - rb / 2, c + rb / 2, 0.55))
    return gaten


BUURHUIZEN = []  # (x0, x1, z0, z1, kant, naam, deur_rechts) per neighbour's house, for SNEDE


def huis(naam, x0, x1, kant, vrij_l, vrij_r, steen, deur_rechts, schouw, variant=0):
    """Een buurhuis van twee bouwlagen met zadeldak, in de bouwstijl van de live woning.
    Geeft het midden van de voordeur terug (langs x)."""
    z0, z1 = zr(kant, TUIN, TUIN + D)
    BUURHUIZEN.append((x0, x1, min(z0, z1), max(z0, z1), kant, naam, deur_rechts))
    h = LAGEN * FH
    zm = (z0 + z1) / 2
    mat = M[steen]
    for i, (a, b) in enumerate([((x0, z1), (x1, z1)), ((x1, z1), (x1, z0)), ((x1, z0), (x0, z0)), ((x0, z0), (x0, z1))]):
        muur(f"{naam}-muur{i}", a, b, 0, h, mat)
    for gx in (x0, x1):
        vs = [V(gx, h, z0), V(gx, h, z1), V(gx, h + NOK, zm)]
        mesh(f"{naam}-puntgevel", vs, [(0, 1, 2)], mat, uvs=[(0, h / 1.984), ((z1 - z0) / 3.232, h / 1.984), ((zm - z0) / 3.232, (h + NOK) / 1.984)])
    # Dak: zelfde goot- (h - 0.05) en nokhoogte als de live woning, overstek aan vrije gevels.
    xa = x0 - (0.15 if vrij_l else 0.0)
    xb = x1 + (0.15 if vrij_r else 0.0)
    yE, yR = h - 0.05, h + NOK
    for zE in (z1 + OV, z0 - OV):
        sl = math.hypot(zE - zm, yR - yE)
        mesh(f"{naam}-dak", [V(xa, yE, zE), V(xb, yE, zE), V(xb, yR, zm), V(xa, yR, zm)], [(0, 1, 2, 3)], M["pannen"],
             uvs=[(0, 0), ((xb - xa) / 2.16, 0), ((xb - xa) / 2.16, sl / 2.16), (0, sl / 2.16)])
        blok(f"{naam}-boei", xa, xb, yE - 0.24, yE + 0.01, zE - 0.03, zE + 0.03, M["boei"])
        zg = zE + (0.08 if zE > zm else -0.08)
        cilinder(f"{naam}-goot", (xa, yE - 0.14, zg), (xb, yE - 0.14, zg), 0.07, M["zink"], 12)
        for xw, vrij in ((xa, vrij_l), (xb, vrij_r)):
            if vrij:  # windveer langs de schuine dakrand
                mesh(f"{naam}-windveer", [V(xw, yE - 0.22, zE), V(xw, yR - 0.22, zm), V(xw, yR + 0.04, zm), V(xw, yE + 0.04, zE)], [(0, 1, 2, 3)], M["boei"])
    cilinder(f"{naam}-nok", (xa, yR + 0.02, zm), (xb, yR + 0.02, zm), 0.11, M["nokpan"], 14)
    if schouw:
        sx = x0 + (x1 - x0) * 0.66
        zc = zm - kant * 1.0  # op het achterste dakvlak
        blok(f"{naam}-schouw", sx, sx + 0.6, h + NOK * 0.5, h + NOK + 0.75, zc - 0.3, zc + 0.3, mat)
        blok(f"{naam}-schouwkap", sx - 0.06, sx + 0.66, h + NOK + 0.75, h + NOK + 0.85, zc - 0.36, zc + 0.36, M["arduin"])

    # Arduinen plint rondom en een regenpijp op elke hoek onder de goot, zoals bij de live woning.
    blok(f"{naam}-plint", x0 - 0.03, x1 + 0.03, 0, 0.32, z0 - 0.03, z1 + 0.03, M["arduin"])
    for px in ((x0 + 0.12,) if vrij_l else ()) + ((x1 - 0.12,) if vrij_r else ()) or (x0 + 0.12,):
        for pz in (z1 + 0.08, z0 - 0.08):
            cilinder(f"{naam}-afvoer", (px, 0.05, pz), (px, yE - 0.14, pz), 0.045, M["zink"], 10)
    voor = Gevel("z", z1 if kant > 0 else z0, kant)
    achter = Gevel("z", z0 if kant > 0 else z1, -kant)
    bw = x1 - x0
    # Voorgevel: beneden de deur
    # met een zijlicht en een breed leefruimteraam, boven een overloopraam en
    # slaapkamerramen op hun eigen verdeling. Geen kolomraster: echte ramen staan zelden
    # recht boven elkaar. `variant` laat de slaapkamerramen per huis anders afwisselen.
    dc = x1 - 1.1 if deur_rechts else x0 + 1.1
    voor.deur(dc - 0.5, dc + 0.5)
    for v in range(LAGEN):
        for a0, a1, b0 in periode_ramen(bw, dc - 0.5 - x0, dc + 0.5 - x0, v, variant):
            # Voor 1950 met een bovenlicht (kalf); een raam tot op de vloer zonder dorpel.
            voor.raam(x0 + a0, x0 + a1, v * FH + 0.3 + b0, v * FH + 2.55, dorpel=b0 > 0.1,
                      kalf=0.42 if PERIODE == "voor1950" else 0.0)
    # Achtergevel: schuifraam naar het terras en een raam ernaast; boven een
    # badkamerraam hoog in de muur en slaapkamerramen, niet recht boven de ramen beneden.
    achter.raam(x0 + bw * 0.3 - 1.2, x0 + bw * 0.3 + 1.2, 0.3, 2.55, dorpel=False)
    if bw > 6:
        achter.raam(x0 + bw * 0.78 - 0.6, x0 + bw * 0.78 + 0.6, 1.15, 2.55)
    for f, rb, y0 in ((0.18, 1.2, 1.15), (0.55, 0.7, 1.75)) + (((0.84, 1.1, 1.15),) if bw >= 7.5 else ()):
        cx = x0 + bw * f
        achter.raam(cx - rb / 2, cx + rb / 2, FH + y0, FH + 2.55)
    # Zijgevels: alleen aan een vrije kant.
    zachter, zvoor = (z0, z1) if kant > 0 else (z1, z0)
    for vrij, xg, nx in ((vrij_l, x0, -1), (vrij_r, x1, 1)):
        if not vrij:
            continue
        g = Gevel("x", xg, nx)
        ramen = [(0, 0.3, 1.2), (1, 0.55, 1.0)] + ([(0, 0.78, 0.9)] if L > 10.5 else [])
        for v, f, rb in ramen:
            cz = zachter + (zvoor - zachter) * f
            g.raam(cz - rb / 2, cz + rb / 2, v * FH + 1.2, v * FH + 2.55)
    return dc


# ───────────────────────── planten ─────────────────────────

def importeer(naam):
    """Een Poly Haven-model als één verborgen mesh (stam en blad samen), om te kopiëren."""
    voor_obj = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=f"{ASSETS}/{naam}/{naam}.gltf")
    nieuw = [o for o in bpy.data.objects if o not in voor_obj]
    namen = [o.name for o in nieuw]  # join() removes objects; keep names, not references
    meshes = [o for o in nieuw if o.type == "MESH"]
    bpy.ops.object.select_all(action="DESELECT")
    for o in meshes:
        mw = o.matrix_world.copy()
        o.parent = None
        o.matrix_world = mw
        o.select_set(True)
    bpy.context.view_layer.objects.active = meshes[0]
    if len(meshes) > 1:
        bpy.ops.object.join()
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
    bron = bpy.context.view_layer.objects.active
    for nm in namen:
        o = bpy.data.objects.get(nm)
        if o is not None and o != bron:
            bpy.data.objects.remove(o)
    bron.hide_render = True
    bron.hide_viewport = True
    bron.name = naam
    return bron


def plaats(bron, x, z, hoogte, hoek=None, y=0.0):
    """Een linked duplicate van `bron`, met de onderkant op de grond en `hoogte` hoog."""
    lo = Vector([min(c[i] for c in bron.bound_box) for i in range(3)])
    hi = Vector([max(c[i] for c in bron.bound_box) for i in range(3)])
    f = hoogte / (hi.z - lo.z)
    o = bron.copy()
    sc.collection.objects.link(o)
    o.hide_render = False
    o.hide_viewport = False
    o.scale = (f, f, f)
    o.rotation_euler = (0, 0, random.random() * math.tau if hoek is None else hoek)
    mid = Vector(((lo.x + hi.x) / 2, (lo.y + hi.y) / 2, lo.z)) * f
    mid.rotate(o.rotation_euler)
    o.location = V(x, y, z) - mid
    return link(o)


BOMEN = [importeer(n) for n in ("island_tree_01", "island_tree_02", "island_tree_03", "tree_small_02")]
BOOM_DATA = {b.data for b in BOMEN}
TUINSET = importeer("outdoor_table_chair_set_01")


def boom(x, z, hoogte):
    return plaats(random.choice(BOMEN), x, z, hoogte)


def bladmat(naam, kleuren, rough=0.45, sss=0.0):
    """Groen dat per spriet/blad varieert via Object Info > Random (werkt per instance)."""
    m = bpy.data.materials.new(naam)
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    oi = nt.nodes.new("ShaderNodeObjectInfo")
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    els = ramp.color_ramp.elements
    els[0].color = (*srgb(kleuren[0]), 1)
    els[1].color = (*srgb(kleuren[-1]), 1)
    for i, k in enumerate(kleuren[1:-1], start=1):
        e = els.new(i / (len(kleuren) - 1))
        e.color = (*srgb(k), 1)
    nt.links.new(oi.outputs["Random"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], b.inputs["Base Color"])
    b.inputs["Roughness"].default_value = rough
    if sss:
        b.inputs["Subsurface Weight"].default_value = sss
    return m


def maak_mesh(naam, verts, faces, mat):
    me = bpy.data.meshes.new(naam)
    me.from_pydata(verts, [], faces)
    me.materials.append(mat)
    o = bpy.data.objects.new(naam, me)
    sc.collection.objects.link(o)
    o.hide_render = True
    o.hide_viewport = True
    return o


def graspol(naam, sprieten, h0, h1, breed, kleuren, seed):
    """Een pol sprieten, licht gebogen, in alle richtingen."""
    rnd = random.Random(seed)
    vs, fs = [], []
    for _ in range(sprieten):
        a = rnd.random() * math.tau
        h = h0 + rnd.random() * (h1 - h0)
        lean = 0.15 + rnd.random() * 0.4
        dx, dy = math.cos(a), math.sin(a)
        px, py = -dy * breed, dx * breed
        ox, oy = rnd.uniform(-0.03, 0.03), rnd.uniform(-0.03, 0.03)
        i = len(vs)
        for t, w in ((0, 1.0), (0.5, 0.75), (1, 0.0)):
            cx, cy, cz = ox + dx * lean * h * t * t, oy + dy * lean * h * t * t, h * t
            vs += [(cx - px * w, cy - py * w, cz), (cx + px * w, cy + py * w, cz)]
        fs += [(i, i + 1, i + 3, i + 2), (i + 2, i + 3, i + 5, i + 4)]
    return maak_mesh(naam, vs, fs, bladmat(naam, kleuren, 0.5, 0.15))


def beukblad():
    """Een beukenblad van 5 x 3 cm, licht gebold."""
    vs = [(0, 0, 0)]
    for k in range(10):
        a = k / 10 * math.tau
        vs.append((math.cos(a) * 0.025, math.sin(a) * 0.015, 0.004 * (1 - abs(math.cos(a)))))
    fs = [(0, 1 + k, 1 + (k + 1) % 10) for k in range(10)]
    return maak_mesh("beukblad", vs, fs, bladmat("blad", ["#2c4a16", "#3d5e1d", "#507326", "#678a31"], 0.4, 0.1))


# Gemaaid gazon: korte, dichte pollen met een paar gelige toppen.
GAZON = graspol("gazonpol", 14, 0.05, 0.11, 0.0028, ["#36511d", "#425f24", "#4f6c2a", "#5f7a31", "#72863c", "#868b4a"], 1)
# Weiland: lang gras.
WEIDE = graspol("weidepol", 18, 0.18, 0.42, 0.003, ["#4a6226", "#5a722f", "#6f8238", "#8a8f4a", "#9c9658"], 2)
BLAD = beukblad()
# Onderlaag van een haag: donker groen, zodat gaten tussen de blaadjes als schaduw lezen.
M["haag"] = ruw("haag", ("#1c2e10", "#34501c"), 14.0, 1.0)


def verspreid(o, bron, dichtheid, schaal=(0.7, 1.3), uitsparen=(), hou_basis=True, rechtop=False):
    """Geometry nodes: instances van `bron` over de vlakken van `o`, behalve in `uitsparen`
    (rechthoeken in three.js-coördinaten x0, x1, z0, z1)."""
    ng = bpy.data.node_groups.new(f"verspreid-{o.name}", "GeometryNodeTree")
    ng.interface.new_socket(name="Geometry", in_out="INPUT", socket_type="NodeSocketGeometry")
    ng.interface.new_socket(name="Geometry", in_out="OUTPUT", socket_type="NodeSocketGeometry")
    N, Lk = ng.nodes, ng.links
    gi, go = N.new("NodeGroupInput"), N.new("NodeGroupOutput")
    dist = N.new("GeometryNodeDistributePointsOnFaces")
    dist.inputs["Density"].default_value = dichtheid
    Lk.new(gi.outputs[0], dist.inputs["Mesh"])
    punten = dist.outputs["Points"]
    if uitsparen:
        pos = N.new("GeometryNodeInputPosition")
        sep = N.new("ShaderNodeSeparateXYZ")
        Lk.new(pos.outputs[0], sep.inputs[0])
        weg = None
        for x0, x1, z0, z1 in uitsparen:
            conds = []
            for sock, val, op in ((0, x0, "GREATER_THAN"), (0, x1, "LESS_THAN"), (1, -z1, "GREATER_THAN"), (1, -z0, "LESS_THAN")):
                c = N.new("FunctionNodeCompare")
                c.data_type = "FLOAT"
                c.operation = op
                Lk.new(sep.outputs[sock], c.inputs[0])
                c.inputs[1].default_value = val
                conds.append(c.outputs[0])
            acc = conds[0]
            for c in conds[1:]:
                bm = N.new("FunctionNodeBooleanMath")
                bm.operation = "AND"
                Lk.new(acc, bm.inputs[0])
                Lk.new(c, bm.inputs[1])
                acc = bm.outputs[0]
            if weg is None:
                weg = acc
            else:
                bm = N.new("FunctionNodeBooleanMath")
                bm.operation = "OR"
                Lk.new(weg, bm.inputs[0])
                Lk.new(acc, bm.inputs[1])
                weg = bm.outputs[0]
        dg = N.new("GeometryNodeDeleteGeometry")
        dg.domain = "POINT"
        Lk.new(punten, dg.inputs["Geometry"])
        Lk.new(weg, dg.inputs["Selection"])
        punten = dg.outputs[0]
    info = N.new("GeometryNodeObjectInfo")
    info.transform_space = "ORIGINAL"
    info.inputs["Object"].default_value = bron
    rot = N.new("FunctionNodeRandomValue")
    rot.data_type = "FLOAT_VECTOR"
    vmax = next(i for i in rot.inputs if i.type == "VECTOR" and i.name == "Max")
    vmax.default_value = (0.25, 0.25, math.tau) if rechtop else (math.tau, math.tau, math.tau)
    rot_uit = next(o for o in rot.outputs if o.type == "VECTOR")
    sch = N.new("FunctionNodeRandomValue")
    sch.data_type = "FLOAT"
    fl = [i for i in sch.inputs if i.type == "VALUE" and i.name in ("Min", "Max")]
    fl[0].default_value, fl[1].default_value = schaal
    sch_uit = next(o for o in sch.outputs if o.type == "VALUE")
    inst = N.new("GeometryNodeInstanceOnPoints")
    Lk.new(punten, inst.inputs["Points"])
    Lk.new(info.outputs["Geometry"], inst.inputs["Instance"])
    Lk.new(rot_uit, inst.inputs["Rotation"])
    Lk.new(sch_uit, inst.inputs["Scale"])
    if hou_basis:
        j = N.new("GeometryNodeJoinGeometry")
        Lk.new(inst.outputs[0], j.inputs[0])
        Lk.new(gi.outputs[0], j.inputs[0])
        Lk.new(j.outputs[0], go.inputs[0])
    else:
        Lk.new(inst.outputs[0], go.inputs[0])
    mod = o.modifiers.new("verspreid", "NODES")
    mod.node_group = ng
    return o


ruis = bpy.data.textures.new("haagruis", "CLOUDS")
ruis.noise_scale = 0.12
ruis.noise_depth = 2


def haag(x0, x1, z0, z1, hoogte, dicht=2200):
    """Geschoren beukenhaag: onderverdeeld blok met golving en losse blaadjes erop."""
    if abs(x1 - x0) < 0.3 or abs(z1 - z0) < 0.3:
        return None
    o = blok("haag", x0, x1, 0.0, hoogte, z0, z1, M["haag"])
    sub = o.modifiers.new("sub", "SUBSURF")
    sub.subdivision_type = "SIMPLE"
    sub.levels = sub.render_levels = 4
    dp = o.modifiers.new("golf", "DISPLACE")
    dp.texture = ruis
    dp.texture_coords = "GLOBAL"
    dp.strength = 0.08
    dp.mid_level = 0.5
    sm = o.modifiers.new("zacht", "SMOOTH")
    sm.factor = 0.6
    sm.iterations = 4
    verspreid(o, BLAD, dicht, (0.8, 1.35))
    return o


def struik(x, z, hoogte, breed):
    """Een gesnoeide tuinstruik (buxus, hortensia), gebouwd zoals de haag: een afgeronde
    bol met blaadjes. Niet van Poly Haven: shrub_01 tot 04 zijn rijen kruidachtige plantjes
    en jonge boompjes in één model. Samengevoegd en opgeschaald tot struikhoogte lagen ze
    als dorre takjes tot meters buiten de border, op opritten en paden."""
    r = min(breed, hoogte * 1.3) / 2 * random.uniform(0.85, 1.0)
    o = blok("struik", x - r, x + r, -0.08, hoogte, z - r, z + r, M["haag"])
    sub = o.modifiers.new("sub", "SUBSURF")
    sub.levels = sub.render_levels = 3
    dp = o.modifiers.new("golf", "DISPLACE")
    dp.texture = ruis
    dp.texture_coords = "GLOBAL"
    dp.strength = 0.06
    dp.mid_level = 0.5
    verspreid(o, BLAD, 2000, (0.8, 1.35))
    return o


# ───────────────────────── tuinonderdelen ─────────────────────────

UIT = [(-T - 0.05, W + T + 0.05, -T - 0.05, F + 0.05)]  # geen gras onder de live woning

# Wat de camera ziet, in schermcoördinaten (zelfde assen als three.js), voor deze HOEK:
# IsoHouse3D zetAssen bij hoekAz, en het midden zoals straat.tsx het beeld plaatst (spiegel:
# l/2 + 3 gespiegeld om het huis). Met de assen van voor-rechts snoeide de culling vanuit een
# andere hoek weg wat daar juist in beeld staat.
_R = Vector((SZ, 0, -SX)).normalized()
_K = Vector((SX, 1, SZ)).normalized()
_O = _K.cross(_R).normalized()
_DOEL = Vector((W / 2, YU, L / 2 + 3 * SZ))
_HALF = (SCHAAL / 2, SCHAAL * RES[1] / RES[0] / 2)


def in_beeld(x0, x1, z0, z1, hoog=10.0, marge=2.0):
    """Valt een doos (three.js x/z, hoogte `hoog`) op het scherm? Wat er buiten valt,
    bouwen we niet: elke haag en elke boom kost opbouw- en rendertijd."""
    us, vs = [], []
    for x in (x0, x1):
        for z in (z0, z1):
            for y in (0.0, hoog):
                p = Vector((x, y, z)) - _DOEL
                us.append(p.dot(_R))
                vs.append(p.dot(_O))
    return max(us) > -_HALF[0] - marge and min(us) < _HALF[0] + marge and max(vs) > -_HALF[1] - marge and min(vs) < _HALF[1] + marge


def gazon(naam, x0, x1, z0, z1, uit):
    """Een gazonvlak met gaten waar verharding, huizen en borders liggen.

    Eerder werden de sprieten op die plekken achteraf weggefilterd in geometry nodes:
    met honderd rechthoeken waren dat honderden vergelijkingen per spriet, voor
    miljoenen sprieten. Een raster op de randen van de rechthoeken doet het één keer."""
    rel = [r for r in uit if r[1] > x0 and r[0] < x1 and r[3] > z0 and r[2] < z1]
    xs = sorted({x0, x1, *(min(max(v, x0), x1) for r in rel for v in r[:2])})
    zs_ = sorted({z0, z1, *(min(max(v, z0), z1) for r in rel for v in r[2:])})
    verts, faces, idx = [], [], {}

    def vi(i, j):
        if (i, j) not in idx:
            idx[(i, j)] = len(verts)
            verts.append(V(xs[i], 0.0, zs_[j]))
        return idx[(i, j)]

    for j in range(len(zs_) - 1):
        cz = (zs_[j] + zs_[j + 1]) / 2
        rij_ = [r for r in rel if r[2] < cz < r[3]]
        for i in range(len(xs) - 1):
            cx = (xs[i] + xs[i + 1]) / 2
            if any(r[0] < cx < r[1] for r in rij_):
                continue
            if not in_beeld(xs[i], xs[i + 1], zs_[j], zs_[j + 1], 0.2):
                continue
            faces.append((vi(i, j), vi(i, j + 1), vi(i + 1, j + 1), vi(i + 1, j)))
    return mesh(naam, verts, faces, M["gras"])


def verhard(naam, x0, x1, z0, z1, mat, y=0.015):
    x0, x1 = sorted((x0, x1))
    z0, z1 = sorted((z0, z1))
    UIT.append((x0 - 0.03, x1 + 0.03, z0 - 0.03, z1 + 0.03))
    return vlak(naam, x0, z0, x1, z1, mat, y)


def scherm_x(x0, x1, z, hoogte=1.8):
    """Tuinschermen evenwijdig met x: houten planken tussen palen om de 1,8 m."""
    x0, x1 = sorted((x0, x1))
    blok("scherm", x0, x1, 0.05, hoogte, z - 0.02, z + 0.02, M["scherm"])
    n = max(1, round((x1 - x0) / 1.8))
    for k in range(n + 1):
        px = x0 + (x1 - x0) * k / n
        blok("schermpaal", px - 0.045, px + 0.045, 0, hoogte + 0.05, z - 0.045, z + 0.045, M["paaltje"])


def scherm_z(x, z0, z1, hoogte=1.8):
    z0, z1 = sorted((z0, z1))
    blok("scherm", x - 0.02, x + 0.02, 0.05, hoogte, z0, z1, M["scherm"])
    n = max(1, round((z1 - z0) / 1.8))
    for k in range(n + 1):
        pz = z0 + (z1 - z0) * k / n
        blok("schermpaal", x - 0.045, x + 0.045, 0, hoogte + 0.05, pz - 0.045, pz + 0.045, M["paaltje"])


def tuinhuis(x0, x1, z0, z1):
    """Houten tuinhuis met plat EPDM-dak."""
    UIT.append((x0 - 0.2, x1 + 0.2, z0 - 0.2, z1 + 0.2))
    blok("tuinhuis", x0, x1, 0, 2.2, z0, z1, M["tuinhuis"])
    blok("tuinhuisdak", x0 - 0.15, x1 + 0.15, 2.2, 2.32, z0 - 0.15, z1 + 0.15, M["epdm"])
    blok("tuinhuisboord", x0 - 0.17, x1 + 0.17, 2.28, 2.36, z0 - 0.17, z1 + 0.17, M["boei"])


def border(x0, x1, z0, z1, n, hoog=(0.7, 1.4)):
    """Strook houtschors met struiken, zoals langs elke tuinafsluiting. Een struik is
    hooguit zo breed als zijn plek in de strook, plus wat hij over de rand mag hangen."""
    verhard("border", x0, x1, z0, z1, M["schors"], 0.02)
    langs_z = abs(x1 - x0) < abs(z1 - z0)
    diep, lang = sorted((abs(x1 - x0), abs(z1 - z0)))
    breed = min(diep + 0.4, lang / n + 0.3)
    for k in range(n):
        t = (k + 0.5) / n
        struik(x0 + (x1 - x0) * (0.5 if langs_z else t), z0 + (z1 - z0) * (t if langs_z else 0.5), random.uniform(*hoog), breed)


# ───────────────────────── auto's ─────────────────────────

def lak(naam, hexkleur, metaal):
    """Autolak: een basislaag met metaalschilfers onder een blanke laklaag. De schilfers
    zijn fijne ruis op de normaal van de basislaag; de laklaag erboven blijft spiegelglad."""
    m = bpy.data.materials.new(naam)
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*srgb(hexkleur), 1)
    b.inputs["Metallic"].default_value = metaal
    b.inputs["Roughness"].default_value = 0.32
    b.inputs["Coat Weight"].default_value = 1.0
    b.inputs["Coat Roughness"].default_value = 0.03
    b.inputs["Coat IOR"].default_value = 1.5
    nz = nt.nodes.new("ShaderNodeTexNoise")
    nz.inputs["Scale"].default_value = 2200.0
    nz.inputs["Detail"].default_value = 1.0
    bp = nt.nodes.new("ShaderNodeBump")
    bp.inputs["Strength"].default_value = 0.12 * metaal
    bp.inputs["Distance"].default_value = 0.001
    nt.links.new(nz.outputs["Fac"], bp.inputs["Height"])
    nt.links.new(bp.outputs["Normal"], b.inputs["Normal"])
    return m


def autoglas():
    """Getint autoglas: donker, spiegelt de lucht, en de interieurschaduw erachter."""
    m = bpy.data.materials.new("ruit")
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*srgb("#0d1317"), 1)
    b.inputs["Roughness"].default_value = 0.02
    b.inputs["Specular IOR Level"].default_value = 0.7
    b.inputs["Coat Weight"].default_value = 1.0
    b.inputs["Coat Roughness"].default_value = 0.0
    return m


def lichtmat(naam, hexkleur, gloed):
    """Lamp achter helder glas: spiegelend, met een zwakke eigen gloed."""
    m = kleur(naam, srgb(hexkleur), 0.05)
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Coat Weight"].default_value = 1.0
    b.inputs["Emission Color"].default_value = (*srgb(hexkleur), 1)
    b.inputs["Emission Strength"].default_value = gloed
    return m


M.update({
    "band": kleur("band", srgb("#161718"), 0.9),
    "flank": kleur("flank", srgb("#232426"), 0.75),
    "velg": kleur("velg", srgb("#c4c7ca"), 0.18, 1.0),
    "velgdonker": kleur("velgdonker", srgb("#3a3d40"), 0.4, 0.8),
    "kunststof": kleur("kunststof", srgb("#1e1f21"), 0.55),
    "chroom": kleur("chroom", srgb("#d9dcdf"), 0.08, 1.0),
    "ruit": autoglas(),
    "koplamp": lichtmat("koplamp", "#f4f6f8", 0.4),
    "achterlicht": lichtmat("achterlicht", "#a5100f", 0.6),
    "plaat": kleur("plaat", srgb("#f3f3ef"), 0.45),
    "plaattekst": kleur("plaattekst", srgb("#9b1b1b"), 0.5),
})
# Grijs metallic, zwart, parelwit en donkerblauw metallic: de kleuren van de meeste
# Vlaamse opritten. Zwart en wit met weinig metaal, zoals uni- en parelmoerlak.
LAKKEN = [lak("lak-grijs", "#6f757b", 0.75), lak("lak-zwart", "#0b0c0e", 0.35),
          lak("lak-wit", "#e6e7e6", 0.12), lak("lak-blauw", "#182540", 0.7)]

# Echte maten (m): lengte, breedte, gordellijn, dak, bodemvrijheid, wielstraal,
# overbouw achter en voor, en de ruiten als (achter, voor) vanaf de achterkant:
# onderaan op de gordellijn en bovenaan onder het dak.
MODELLEN = {
    "hatchback": dict(L=4.10, B=1.78, gordel=0.93, dak=1.46, vrij=0.15, r=0.31, oa=0.62, ov=0.82, onder=(0.22, 2.86), boven=(0.46, 2.06), rails=False),
    "break": dict(L=4.65, B=1.80, gordel=0.94, dak=1.47, vrij=0.15, r=0.32, oa=0.92, ov=0.88, onder=(0.18, 3.16), boven=(0.30, 2.36), rails=True),
    "suv": dict(L=4.45, B=1.86, gordel=1.06, dak=1.68, vrij=0.21, r=0.36, oa=0.78, ov=0.86, onder=(0.24, 3.02), boven=(0.40, 2.32), rails=True),
}


# The car on every driveway: a Volvo S90 Recharge, a Belgian company car. Model "Volvo S90
# Recharge (Free)" by lazercar on Sketchfab, CC BY 4.0
# (https://sketchfab.com/3d-models/volvo-s90-recharge-free-9462b07c10244fd4a28d86846dc9e3a9),
# made light with auto-voorbereiden.py (no interior, 150 000 faces, nose at x = 0). It lives
# outside the repo, next to the Poly Haven assets: ~/Blender/huis3d/auto. Missing file = the
# procedural cars below, so a street still renders. AUTO_GLB picks another model (the BMW 335d
# Touring by tonielpro520, also CC BY, is there too).
AUTO_GLB = os.environ.get("AUTO_GLB", os.path.join(os.path.dirname(ASSETS.rstrip("/")), "auto", "volvo-s90.glb"))
AUTO_LENGTE = float(os.environ.get("AUTO_LENGTE", "4.963"))  # S90: 4963 mm; BMW E91: 4.52

# The models' own materials light differently from the street; the script's car materials match
# it. Badges and plate textures go black: no brand on the driveway. The paint (LAK_MAT) is set
# per car.
LAK_MAT = {"body_color", "Car_Paint"}
AUTO_MAT = {
    # BMW 335d Touring
    "glass_window": "ruit", "chrome": "chroom", "aluminium": "chroom", "rims_1": "velg",
    "steel": "velgdonker", "tyre": "band", "black_gloss": "kunststof", "black_matt": "kunststof",
    "FrontColor": "kunststof", "logoe91": "kunststof", "glass_lamp": "koplamp",
    "glass_lamp_fr": "koplamp", "light": "koplamp", "glass_lamp_rear": "achterlicht",
    "light_red_1": "achterlicht", "light2": "knipper", "interior_3": "interieur",
    # Volvo S90
    "Glass": "ruit", "Black_Glass": "ruit", "crystal": "ruit", "Glass_wavey": "ruit",
    "Chrome": "chroom", "metal_rough": "chroom", "Metal_Turnsignal": "chroom", "tailpipes": "chroom",
    "Rims": "velg", "disc": "velgdonker", "caliper": "velgdonker", "Metal_Rough": "velgdonker",
    "Metal_Black_Rough": "kunststof", "Tire": "band", "rubber": "band",
    "Plastic": "kunststof", "Black_Glossy": "kunststof", "null": "kunststof", "heaxagon_glass": "kunststof",
    "Glass_headlights": "koplamp", "Headlight_Insides": "koplamp", "GlassRunninglight": "koplamp",
    # Both sit only in the taillights of the Volvo (MainReflectors, Diffusers Taillight).
    "emission": "achterlicht", "Translucent_Glass": "achterlicht",
    "Taillight": "achterlicht", "Glass_Taillight": "achterlicht",
    "turnsignal": "knipper", "Turn_signaltaillight": "knipper", "Shell": "interieur",
}
M["knipper"] = lichtmat("knipper", "#e07a10", 0.3)
M["interieur"] = kleur("interieur", srgb("#2a2b2d"), 0.8)


def importeer_auto():
    """The car model as one hidden mesh in metres: nose at x = 0, the body along +x, centred
    across y, wheels on z = 0. None when the file is missing."""
    if not os.path.exists(AUTO_GLB):
        print("geen auto-model:", AUTO_GLB)
        return None
    voor_obj = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=AUTO_GLB)
    nieuw = [o for o in bpy.data.objects if o not in voor_obj]
    namen = [o.name for o in nieuw]
    meshes = [o for o in nieuw if o.type == "MESH"]
    bpy.ops.object.select_all(action="DESELECT")
    for o in meshes:
        mw = o.matrix_world.copy()
        o.parent = None
        o.matrix_world = mw
        o.select_set(True)
    bpy.context.view_layer.objects.active = meshes[0]
    if len(meshes) > 1:
        bpy.ops.object.join()
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    bron = bpy.context.view_layer.objects.active
    for nm in namen:
        o = bpy.data.objects.get(nm)
        if o is not None and o != bron:
            bpy.data.objects.remove(o)
    me = bron.data
    lo = Vector([min(v.co[i] for v in me.vertices) for i in range(3)])
    hi = Vector([max(v.co[i] for v in me.vertices) for i in range(3)])
    f = AUTO_LENGTE / (hi.x - lo.x)
    me.transform(Matrix.Scale(f, 4) @ Matrix.Translation(Vector((-lo.x, -(lo.y + hi.y) / 2, -lo.z))))
    for slot in bron.material_slots:
        naam = slot.material.name.split(".")[0] if slot.material else ""
        if naam in AUTO_MAT:
            slot.material = M[AUTO_MAT[naam]]
    bron.hide_render = True
    bron.hide_viewport = True
    bron.name = "auto-model"
    return bron


AUTO_BRON = importeer_auto()


def auto_model(cx, zn, d, lakmat):
    """The car model with its nose on z = `zn`, pointing in direction `d` (+1/-1 along z), in
    `lakmat`. A linked duplicate: the paint is set per object, the rest is shared."""
    o = AUTO_BRON.copy()
    sc.collection.objects.link(o)
    o.hide_render = False
    o.hide_viewport = False
    # The model points along -x (nose at x = 0, body along +x); the body must run from the
    # nose against `d`, which is +d along Blender y (V flips z).
    o.rotation_mode = "XYZ"  # the glTF import leaves quaternions, which ignore rotation_euler
    o.rotation_euler = (0, 0, d * math.pi / 2)
    o.location = V(cx, 0.0, zn)
    for slot in o.material_slots:
        if slot.material and slot.material.name.split(".")[0] in LAK_MAT:
            slot.link = "OBJECT"
            slot.material = lakmat
    return link(o)


def auto(cx, zn, d, model, lakmat):
    """Een personenwagen in de lengte van z, met de neus op z = `zn` en in richting
    `d` (+1/-1 langs z). Een carrosserie met zijprofiel en wielkasten, een cabine van
    getint glas met zwarte stijlen, wielen met band, flank en spaakvelg, deurnaden en
    handgrepen, lichten, nummerplaten en (break, SUV) dakrails."""
    m = MODELLEN[model]
    L, B, r = m["L"], m["B"], m["r"]
    za = zn - d * L  # achterkant

    def z(u):
        return za + d * u

    def stuk(naam, u0, u1, y0, y1, b, mat, bevel=0.0):
        return blok(naam, cx - b / 2, cx + b / 2, y0, y1, z(u0), z(u1), mat, bevel=bevel)

    def profiel(naam, pts, b, mat, bevel):
        """Een zijprofiel (u, y) over de breedte `b` getrokken, met afgeronde randen."""
        n = len(pts)
        vs = [V(cx + k * b / 2, y, z(u)) for k in (-1, 1) for u, y in pts]
        vlakken = [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))]
        vlakken += [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)]
        if d > 0:
            vlakken = [tuple(reversed(f)) for f in vlakken]
        o = mesh(naam, vs, vlakken, mat)
        bv = o.modifiers.new("bevel", "BEVEL")
        bv.width = bevel
        bv.segments = 5
        bv.limit_method = "NONE"
        o.data.shade_smooth()
        return o

    ua, uv = m["oa"], L - m["ov"]  # assen
    wk = r + 0.06  # halve breedte van een wielkast
    yk = 2 * r * 0.82  # bovenkant van de wielkasten
    g = m["gordel"]
    (o0, o1), (b0, b1) = m["onder"], m["boven"]
    # Bovenbak: achteraan op gordelhoogte, de motorkap loopt vanaf de voorruit af naar
    # een lagere, afgeronde neus. Daaronder bumpers en dorpel tussen de wielkasten.
    profiel("auto-bak", [(0, yk), (L, yk), (L, g - 0.26), (L - 0.12, g - 0.13), (o1 + 0.1, g - 0.01), (o1, g), (0.05, g), (0, g - 0.04)], B, lakmat, 0.11)
    stuk("auto-bumper", 0, ua - wk, m["vrij"] + 0.06, yk + 0.05, B - 0.02, lakmat, 0.07)
    stuk("auto-bumper", uv + wk, L, m["vrij"] + 0.06, yk + 0.05, B - 0.02, lakmat, 0.07)
    stuk("auto-dorpel", ua + wk, uv - wk, m["vrij"] + 0.06, yk + 0.05, B - 0.04, lakmat, 0.05)
    # Zwarte kunststof: onderrand, wielkastranden, dorpelstrip en onderbumpers.
    stuk("auto-onder", 0.1, L - 0.1, m["vrij"], m["vrij"] + 0.08, B - 0.3, M["kunststof"])
    stuk("auto-strip", ua + wk, uv - wk, m["vrij"] + 0.02, m["vrij"] + 0.12, B + 0.01, M["kunststof"], 0.03)
    stuk("auto-spoiler", -0.01, ua - wk, m["vrij"], m["vrij"] + 0.12, B - 0.04, M["kunststof"], 0.03)
    stuk("auto-spoiler", uv + wk, L + 0.01, m["vrij"], m["vrij"] + 0.12, B - 0.04, M["kunststof"], 0.03)
    for u in (ua, uv):  # wielkastrand: een dunne zwarte boog boven elk wiel
        for a in range(5):
            h0, h1 = math.radians(20 + a * 28), math.radians(20 + (a + 1) * 28)
            p0 = (u + math.cos(h0) * (r + 0.07), r + math.sin(h0) * (r + 0.07))
            p1 = (u + math.cos(h1) * (r + 0.07), r + math.sin(h1) * (r + 0.07))
            for k in (-1, 1):
                xw = cx + k * (B / 2 + 0.004)
                cilinder("auto-kastrand", (xw, p0[1], z(p0[0])), (xw, p1[1], z(p1[0])), 0.025, M["kunststof"], 8)

    # Cabine: ruiten als schuine afgeknotte piramide met afgeronde randen, het dak erop
    # in de lakkleur, zwarte stijlen ertussen.
    yg, yd = g - 0.02, m["dak"] - 0.06
    bo, bb = B / 2 - 0.08, B / 2 - 0.2

    def afgeknot(naam, onder, boven, ho, hb, mat, bevel=0.0):
        """Een doos die van onder (u-bereik, halve breedte ho) naar boven versmalt."""
        vs = [V(cx - ho, yg, z(onder[0])), V(cx + ho, yg, z(onder[0])), V(cx + ho, yg, z(onder[1])), V(cx - ho, yg, z(onder[1])),
              V(cx - hb, yd, z(boven[0])), V(cx + hb, yd, z(boven[0])), V(cx + hb, yd, z(boven[1])), V(cx - hb, yd, z(boven[1]))]
        # Zelfde volgorde als blok(); gespiegeld langs z keren de vlakken om.
        vlakken = BLOK_VLAKKEN if d < 0 else [tuple(reversed(f)) for f in BLOK_VLAKKEN]
        o = mesh(naam, vs, vlakken, mat)
        if bevel:
            bv = o.modifiers.new("bevel", "BEVEL")
            bv.width = bevel
            bv.segments = 4
            bv.limit_method = "NONE"
            o.data.shade_smooth()
        return o

    afgeknot("auto-ruit", (o0, o1), (b0, b1), bo, bb, M["ruit"], 0.06)
    stuk("auto-dak", b0 - 0.04, b1 + 0.04, yd - 0.02, m["dak"], 2 * bb + 0.06, lakmat, 0.06)
    # B- en C-stijl in zwart glanzend, net buiten de ruit; een chroomlijst onder de ruiten.
    s_ = 0.004
    um = (o0 + o1) / 2 + 0.12
    afgeknot("auto-stijl", (um - 0.06, um + 0.06), (um - 0.06, um + 0.06), bo + s_, bb + s_, M["kunststof"])
    uc = o0 + 0.55
    afgeknot("auto-stijl", (uc - 0.1, uc + 0.12), (b0 + 0.18, b0 + 0.36), bo + s_, bb + s_, lakmat)
    for k in (-1, 1):
        xl = cx + k * (bo + 0.01)
        blok("auto-lijst", xl - 0.01, xl + 0.01, yg + 0.01, yg + 0.035, z(o0 + 0.1), z(o1 - 0.05), M["chroom"])
    # Deurnaden en handgrepen op beide flanken.
    for k in (-1, 1):
        xf = cx + k * (B / 2 + 0.002)
        for un in (um - 0.02, o1 - 0.02, uc - 0.12):
            blok("auto-naad", xf - 0.004, xf + 0.004, yk - 0.06, g - 0.03, z(un - 0.008), z(un + 0.008), M["kunststof"])
        for uh in (um - 0.35, o1 - 0.38):
            blok("auto-greep", xf - 0.012, xf + 0.012, g - 0.17, g - 0.13, z(uh - 0.13), z(uh + 0.01), M["chroom"])
    if m["rails"]:
        for k in (-1, 1):
            xr = cx + k * (bb - 0.06)
            cilinder("auto-rail", (xr, m["dak"] + 0.05, z(b0 + 0.08)), (xr, m["dak"] + 0.05, z(b1 - 0.1)), 0.022, M["kunststof"], 8)
            for ur in (b0 + 0.1, b1 - 0.12):
                blok("auto-railvoet", xr - 0.025, xr + 0.025, m["dak"] - 0.01, m["dak"] + 0.06, z(ur - 0.05), z(ur + 0.05), M["kunststof"])
    # Wielen: band met een iets lichtere flank, een spaakvelg met donkere naaf erachter.
    for u in (ua, uv):
        for k in (-1, 1):
            xb = cx + k * (B / 2 - 0.14)
            cilinder("auto-band", (xb - 0.115, r, z(u)), (xb + 0.115, r, z(u)), r, M["band"], 32)
            xf = xb + k * 0.105
            cilinder("auto-flank", (xf - 0.012, r, z(u)), (xf + 0.012, r, z(u)), r * 0.92, M["flank"], 32)
            xv = xb + k * 0.115
            cilinder("auto-velgbak", (xv - 0.012, r, z(u)), (xv + 0.012, r, z(u)), r * 0.66, M["velgdonker"], 28)
            cilinder("auto-velgrand", (xv - 0.016, r, z(u)), (xv + 0.016, r, z(u)), r * 0.68, M["velg"], 28)
            cilinder("auto-naaf", (xv, r, z(u)), (xv + k * 0.03, r, z(u)), r * 0.16, M["velg"], 16)
            for a in range(5):
                h = a * math.tau / 5 + 0.3
                cilinder("auto-spaak", (xv + k * 0.02, r, z(u)), (xv + k * 0.02, r + math.sin(h) * r * 0.62, z(u + math.cos(h) * r * 0.62)), 0.03, M["velg"], 8)
    # Spiegels aan de voet van de voorruit: kap in de lakkleur, voet in zwart.
    for k in (-1, 1):
        xs = cx + k * (B / 2 + 0.07)
        blok("auto-spiegel", xs - 0.08, xs + 0.08, yg + 0.04, yg + 0.17, z(o1 - 0.14), z(o1 - 0.03), lakmat, bevel=0.03)
        blok("auto-spiegelvoet", cx + k * (B / 2 - 0.02) - 0.03, cx + k * (B / 2 - 0.02) + 0.03, yg - 0.01, yg + 0.06, z(o1 - 0.12), z(o1 - 0.04), M["kunststof"])
    # Koplampen (smal, naar de flank toe getrokken), grille, achterlichten en platen.
    for k in (-1, 1):
        xl = cx + k * (B / 2 - 0.27)
        blok("auto-koplamp", xl - 0.22, xl + 0.22, g - 0.42, g - 0.33, z(L - 0.06), z(L + 0.008), M["koplamp"], bevel=0.02)
        blok("auto-koplamphuis", xl - 0.24, xl + 0.24, g - 0.44, g - 0.31, z(L - 0.07), z(L + 0.002), M["kunststof"], bevel=0.02)
        blok("auto-achterlicht", xl - 0.2, xl + 0.2, g - 0.17, g - 0.05, z(-0.012), z(0.06), M["achterlicht"], bevel=0.02)
    stuk("auto-grille", L - 0.05, L + 0.008, g - 0.58, g - 0.36, 0.74, M["kunststof"], 0.02)
    stuk("auto-grillelijst", L + 0.004, L + 0.012, g - 0.38, g - 0.36, 0.7, M["chroom"])
    stuk("auto-plaat", L, L + 0.02, g - 0.72, g - 0.61, 0.52, M["plaat"])
    stuk("auto-plaat", -0.02, 0, g - 0.42, g - 0.31, 0.52, M["plaat"])
    stuk("auto-plaattekst", L + 0.02, L + 0.024, g - 0.69, g - 0.64, 0.38, M["plaattekst"])
    stuk("auto-plaattekst", -0.024, -0.02, g - 0.39, g - 0.34, 0.38, M["plaattekst"])


AUTOS = {"n": 0}


def parkeer(cx, s_neus, kant):
    """Zet op ongeveer twee op drie opritten een auto, met de neus naar het huis op
    `s_neus` (vanaf de rand van het voetpad). Kleur en model wisselen af."""
    n = AUTOS["n"]
    AUTOS["n"] += 1
    if n % 3 == 2:
        return
    lakmat = LAKKEN[(n * 3 + n // 4) % len(LAKKEN)]
    if AUTO_BRON is not None:
        auto_model(cx, zs(kant, s_neus), -kant, lakmat)
        return
    model = ("hatchback", "break", "suv", "break", "hatchback")[n % 5]
    auto(cx, zs(kant, s_neus), -kant, model, lakmat)


def kavel(i, kant, x0, x1, hx0, hx1, oprit=None, eigen=False, vrij_l=False, vrij_r=False,
          deur_rechts=False, links_af=False):
    """Eén perceel: huis (behalve de live woning), voortuin, oprit en achtertuin.
    x0..x1 is het perceel, hx0..hx1 het huis buitenwerks. `links_af` = bouw ook de
    linker perceelgrens (alleen het eerste perceel van een rij)."""
    if not in_beeld(x0, x1, *zr(kant, 0, EIND), 12.0):
        return
    # Per perceel, op zijn plek ten opzichte van de live woning: links en aan de overkant
    # vanaf x = 0, rechts vanaf de rechtergevel. Zo staat bij elke breedte hetzelfde
    # perceel er hetzelfde bij; de rechterrij schuift alleen op.
    rel = x0 - W if kant == 1 and not eigen and x0 >= W else x0
    zaad("kavel", WONING, PERIODE, kant, eigen, round(rel, 2))
    if eigen:
        dc = DEUR
    else:
        dc = huis(f"huis{kant}-{i}", hx0, hx1, kant, vrij_l, vrij_r, STENEN[i % len(STENEN)], deur_rechts, i % 3 != 1, i)
        UIT.append((hx0 - 0.1, hx1 + 0.1, *zr(kant, TUIN - 0.45, TUIN + D + 0.1)))
    gevel_v = TUIN
    gevel_a = TUIN + D

    # Voortuin: pad naar de voordeur, oprit, lage haag langs het voetpad.
    verhard("voorpad", dc - 0.6, dc + 0.6, *zr(kant, 0, gevel_v - 0.35), M["pad"])
    gaten = [(dc - 0.6, dc + 0.6)]
    if oprit:
        zijstrook = oprit[0] >= hx1 - 0.05 or oprit[1] <= hx0 + 0.05
        verhard("oprit", oprit[0], oprit[1], *zr(kant, 0, (gevel_a - 1.0) if zijstrook else (gevel_v - 0.05)), M["oprit"])
        gaten.append(oprit)
        # Een auto: op de zijstrook naast de voorgevel, of op de parkeerplek in de
        # voortuin van een rijwoning. Niet voor de gevel van de live woning, waar hij
        # deur en leefruimteraam zou bedekken.
        if in_beeld(oprit[0], oprit[1], *zr(kant, 0, gevel_v), 2.0) and (zijstrook or not eigen):
            parkeer((oprit[0] + oprit[1]) / 2, gevel_v + 1.8 if zijstrook else gevel_v - 0.35, kant)
    a = x0 + 0.05
    for g0, g1 in sorted(gaten):
        haag(a, g0 - 0.05, *zr(kant, 0.1, 0.6), 0.85)
        a = g1 + 0.05
    haag(a, x1 - 0.05, *zr(kant, 0.1, 0.6), 0.85)
    # Plantvak onder het voorraam.
    # Een voordeur in het midden (de live open woning) heeft aan elke kant een raam.
    midden = eigen and WONING == "open"
    vakken = [(hx0 + 0.6, dc - 1.2), (dc + 1.2, hx1 - 0.6)] if midden else \
        [(hx0 + 0.6, dc - 1.2) if deur_rechts else (dc + 1.2, hx1 - 0.6)]  # naast het zijlicht
    for rv0, rv1 in vakken:
        if oprit and oprit[0] < rv1 and oprit[1] > rv0:
            rv1 = rv0  # de oprit ligt voor het raam
        if rv1 - rv0 > 1.2:
            # Laag gehouden: het leefruimteraam heeft een lage borstwering.
            border(rv0, rv1, *zr(kant, gevel_v - 1.1, gevel_v - 0.45), max(2, round((rv1 - rv0) / 1.3)), (0.5, 0.8))
    # Een kleine sierboom in de voortuin, aan de kant weg van pad en oprit. Niet bij elk
    # huis: een straat waar elke voortuin hetzelfde staat, leest als een maquette.
    if not eigen and i % 3 != 2 and TUIN > 3:  # in een smalle stadsvoortuin past geen boom
        vrij0, vrij1 = (x0 + 0.8, dc - 1.2) if deur_rechts else (dc + 1.2, x1 - 0.8)
        if oprit:
            vrij0, vrij1 = (max(vrij0, oprit[1] + 0.8), vrij1) if oprit[0] < dc else (vrij0, min(vrij1, oprit[0] - 0.8))
        if vrij1 - vrij0 > 1.0:
            plaats(BOMEN[3], random.uniform(vrij0, vrij1), zs(kant, random.uniform(1.6, 2.4)), random.uniform(3.2, 4.4))
    # Lage haag op de grens tussen twee voortuinen, als daar geen oprit ligt.
    if not oprit or oprit[1] < x1 - 0.5:
        haag(x1 - 0.25, x1 + 0.25, *zr(kant, 0.65, gevel_v - (0.0 if hx1 < x1 - 0.5 else 0.45)), 0.85, 1600)

    # Achtertuin.
    verhard("terras", hx0 + 0.05, hx1 - 0.05, *zr(kant, gevel_a, gevel_a + 3.2), M["terras"])
    if i % 3 == 0 and not eigen:
        plaats(TUINSET, (hx0 + hx1) / 2, zs(kant, gevel_a + 1.7), 0.95, hoek=random.random() * 0.6)
    s_poort = gevel_a - 1.0
    # De zijstroken naast het huis sluiten met een poort ter hoogte van de achtergevel.
    if hx0 - x0 > 0.5:
        scherm_x(x0, hx0, zs(kant, s_poort))
    if x1 - hx1 > 0.5:
        scherm_x(hx1, x1, zs(kant, s_poort))
    # Perceelgrenzen: tuinschermen bij het terras, daarna een hoge haag tot achteraan.
    grenzen = [(x1, x1 - hx1 > 0.5)] + ([(x0, hx0 - x0 > 0.5)] if links_af else [])
    for gx, strook in grenzen:
        s0 = s_poort if strook else gevel_a
        scherm_z(gx, *zr(kant, s0, gevel_a + 5.0))
        haag(gx - 0.3, gx + 0.3, *zr(kant, gevel_a + 5.0, EIND - 0.7), 1.7, 1300)
    haag(x0, x1, *zr(kant, EIND - 0.7, EIND), 1.9, 1300)
    breed = x1 - x0
    # Border langs de linkergrens, tuinhuis achteraan rechts, een boom.
    border(x0 + 0.35, x0 + 1.25, *zr(kant, gevel_a + 5.4, EIND - 1.2), max(2, round((EIND - gevel_a - 6.6) / 2.4)))
    if i % 2 == 0 and breed > 5.2:
        tuinhuis(x1 - 3.0, x1 - 0.6, *zr(kant, EIND - 4.0, EIND - 1.0))
    if breed > 7 or i % 2 == 1:
        boom(x0 + breed * random.uniform(0.35, 0.6), zs(kant, EIND - random.uniform(3.5, 6.0)), random.uniform(6.0, 9.0))


# ───────────────────────── straat ─────────────────────────

def straat():
    vlak("gras", X0, Z0, X1, Z1, M["gras"], 0.0)
    for naam, za, zb in (("voetpad", PAD0, BOORD0), ("voetpad2", BOORD1, PAD1)):
        blok(naam, X0, X1, 0.0, 0.12, za, zb, M["voetpad"])
    # Een centimeter boven het grasvlak: op exact dezelfde hoogte weet Cycles niet welk
    # vlak het raakt, en grote stukken rijweg renderden pikzwart.
    vlak("fietspad", X0, FIETS0, X1, WEG0, M["fietspad"], 0.01)
    vlak("fietspad2", X0, WEG1, X1, FIETS1, M["fietspad"], 0.01)
    vlak("weg", X0, WEG0, X1, WEG1, M["asfalt"], 0.01)
    blok("boord", X0, X1, 0.0, 0.14, BOORD0, PARK0, M["boord"], bevel=0.02)
    blok("boord2", X0, X1, 0.0, 0.14, PARK1, BOORD1, M["boord"], bevel=0.02)
    if PARK:
        # Parkeerstrook in klinkers, op de hoogte van de rijweg.
        vlak("parkeer", X0, PARK0, X1, FIETS0, M["oprit"], 0.012)
        vlak("parkeer2", X0, FIETS1, X1, PARK1, M["oprit"], 0.012)
    x = X0
    while x < X1:
        vlak("streep", x, WEG0 - 0.05, x + 1.0, WEG0 + 0.05, M["streep"], 0.016)
        vlak("streep", x, WEG1 - 0.05, x + 1.0, WEG1 + 0.05, M["streep"], 0.016)
        x += 2.0


def rij(kant, start, richting, eind, breedtes, soort):
    """Percelen langs één kant van de straat, vanaf x = start in `richting` (+1/-1)."""
    x = start
    i = 0
    while (x < eind) if richting > 0 else (x > eind):
        bw = breedtes[i % len(breedtes)] + 2 * T
        if soort == "rij":
            lo, hi = (x, x + bw) if richting > 0 else (x - bw, x)
            dr = i % 2 == 1
            op = (lo + 0.25, lo + 0.25 + OPRIT_R) if dr else (hi - 0.25 - OPRIT_R, hi - 0.25)
            kavel(i, kant, lo, hi, lo, hi, oprit=op, deur_rechts=dr)
            x = hi if richting > 0 else lo
        elif soort == "half":
            # Twee huizen onder één kap, elk met een oprit aan de vrije kant.
            bw2 = breedtes[(i + 1) % len(breedtes)] + 2 * T
            lo = x if richting > 0 else x - (ZIJ + bw + bw2 + ZIJ)
            m = lo + ZIJ + bw
            hi = m + bw2 + ZIJ
            kavel(i, kant, lo, m, lo + ZIJ, m, oprit=(lo + 0.3, lo + 0.3 + OPRIT_B), vrij_l=True)
            kavel(i + 1, kant, m, hi, m, m + bw2, oprit=(hi - 0.3 - OPRIT_B, hi - 0.3), vrij_r=True, deur_rechts=True)
            x = hi if richting > 0 else lo
            i += 1
        else:  # open bebouwing
            lo = x if richting > 0 else x - (3.0 + bw + ZIJ)
            hi = lo + 3.0 + bw + ZIJ
            kavel(i, kant, lo, hi, lo + 3.0, lo + 3.0 + bw, oprit=(hi - 0.3 - OPRIT_B, hi - 0.3), vrij_l=True, vrij_r=True, deur_rechts=i % 2 == 1)
            x = hi if richting > 0 else lo
        i += 1


def omgeving():
    straat()
    var = [W0, W0 + 0.5, W0 - 0.5, W0 + 1.0, W0]
    soort = {2: "rij", 1: "half", 0: "open"}[BUREN]
    reik = 52
    if BUREN == 2:
        # De voordeur van de live woning zit links (DEUR), dus de parkeerplek rechts.
        kavel(0, 1, -T, W + T, -T, W + T, oprit=(W + T - 0.25 - OPRIT_R, W + T - 0.25), eigen=True)
        rij(1, W + T, 1, W + reik, var[1:], "rij")
        rij(1, -T, -1, -reik, var[2:] + var[:2], "rij")
    elif BUREN == 1:
        # De live woning is de rechterhelft van een paar; haar partner staat links.
        lot1 = W + T + ZIJ
        kavel(0, 1, -T, lot1, -T, W + T, oprit=(lot1 - 0.3 - OPRIT_B, lot1 - 0.3), eigen=True, vrij_r=True)
        bwp = W0 + 2 * T
        lo = -T - bwp - ZIJ
        kavel(1, 1, lo, -T, lo + ZIJ, -T, oprit=(lo + 0.3, lo + 0.3 + OPRIT_B), vrij_l=True)
        rij(1, lot1, 1, W + reik, var[1:], "half")
        rij(1, lo, -1, -reik, var[2:] + var[:2], "half")
    else:
        lo, hi = -T - 3.0, W + T + ZIJ
        kavel(0, 1, lo, hi, -T, W + T, oprit=(hi - 0.3 - OPRIT_B, hi - 0.3), eigen=True, vrij_l=True, vrij_r=True)
        rij(1, hi, 1, W + reik, var[1:], "open")
        rij(1, lo, -1, -reik, var[2:] + var[:2], "open")
    # De overkant: dezelfde verkaveling, iets verschoven zodat de rijen niet spiegelen.
    rij(-1, -reik - 4.0, 1, W + reik + 8, var[3:] + var[:3], soort)

    # Bomenrij op de perceelgrens achteraan, aan beide kanten.
    for kant in (1, -1):
        zaad("bomenrij", WONING, PERIODE, kant)
        x = -reik
        while x < W + reik:
            bx_, bz_ = x + random.uniform(-1.5, 1.5), zs(kant, EIND + 3.5 + random.uniform(-1, 1))
            if in_beeld(bx_ - 4, bx_ + 4, bz_ - 4, bz_ + 4, 14):
                boom(bx_, bz_, random.uniform(10, 14))
            x += random.uniform(7, 10)

    # Lantaarns op het voetpad, en de brievenbus van de live woning.
    for lx in (W + T + ZIJ + 0.6, -13.0, W + 22.0):
        lz = BOORD0 - 0.3
        cilinder("lantaarn", (lx, 0.12, lz), (lx, 6.2, lz), 0.08, M["paal"], 16)
        blok("lantaarn-arm", lx - 0.04, lx + 0.04, 6.05, 6.13, lz, lz + 1.0, M["paal"])
        blok("lantaarn-kop", lx - 0.16, lx + 0.16, 5.95, 6.12, lz + 0.8, lz + 1.4, M["paal"], bevel=0.04)
        blok("lantaarn-glas", lx - 0.13, lx + 0.13, 5.93, 5.96, lz + 0.85, lz + 1.35, M["lamp"])
    bx, bz = DEUR + 1.1, PAD0 - 0.9
    blok("bus-paal", bx - 0.04, bx + 0.04, 0, 1.0, bz - 0.04, bz + 0.04, M["bus"])
    blok("bus", bx - 0.2, bx + 0.2, 0.95, 1.4, bz - 0.17, bz + 0.17, M["bus"], bevel=0.03)

    # Gazon met echte sprieten in het stuk dat in beeld kan komen, weiland erachter.
    gz = gazon("gazon", -reik, W + reik, zs(1, EIND), PAD0 - 0.02, UIT)
    verspreid(gz, GAZON, 1300, (0.7, 1.35), hou_basis=False, rechtop=True)
    gz2 = gazon("gazon-over", -reik, W + reik, PAD1 + 0.02, zs(-1, EIND), UIT)
    verspreid(gz2, GAZON, 1300, (0.7, 1.35), hou_basis=False, rechtop=True)
    for kant in (1, -1):
        # Vanuit een achterhoek ligt het weiland achter de live woning vooraan in beeld, tot aan
        # de onderrand: 16 m liet daar een kale strook grasvlak zonder sprieten, op de plek waar
        # vanuit voor-rechts de tuinen van de overkant staan. in_beeld snoeit wat erbuiten valt.
        diep = 40 if kant == 1 and SZ < 0 else 16
        wd = gazon("weide", -reik, W + reik, *zr(kant, EIND, EIND + diep), [])
        verspreid(wd, WEIDE, 260, (0.7, 1.4), hou_basis=False, rechtop=True)


# ───────────────────────── appartement ─────────────────────────
#
# Een hedendaags Vlaams appartementsgebouw op de rooilijn, van rechts naar links:
#   A   onder de live unit: gelijkvloers met fietsenberging en garagepoort, een
#       verdieping met een appartement. De unit zelf is live geometrie.
#   K1  de trappenhal met lift, direct links tegen de unit: inkom, brievenbussen.
#   B, C  twee units van dezelfde maat, K2 een tweede trappenhal, dan D.
#   Daarna sluit de rij aan op oudere rijwoningen (het volgende blok).
# Rechts een open strook met een pleintje, verderop weer rijwoningen: zo ver dat
# niets ervan op het scherm over de unit komt. Achter een binnenplaats met de
# privétuintjes van de gelijkvloerse units.

TOP = YU + BOUWLAGEN * FH  # bovenkant van de gevels = daktop van de live unit
# Na 1990 (PERIODE=na1990) het moderne blok: witte crepi zoals de live unit, een donkere
# sokkel op het gelijkvloers, donkere trappenhallen, antraciet schrijnwerk. Zonder periode
# blijft alles exact zoals de 18 bakstenen renders.
MODERN = APP and PERIODE == "na1990"
KERN = 3.2
UB = W + 2 * T  # een unit buitenwerks
BALKON = os.environ.get("BALKON", "1") != "0"


def vlak_mat(naam, x0, z0, x1, z1, mat, y):
    return vlak(naam, x0, z0, x1, z1, M[mat] if isinstance(mat, str) else mat, y)


def steen(naam, x0, x1, y0, y1, z0, z1, mat="steenapp"):
    per = (1.5, 1.5) if mat == "crepiapp" else (3.232, 1.984)
    return blok(naam, x0, x1, y0, y1, z0, z1, M[mat], uv_live=True, per=per)


def gevelmassa(naam, x0, x1, y1, z0, z1):
    """Het volume van een travee of van het gebouw onder de unit, van de straat tot y1.
    MODERN: het gelijkvloers als sokkel in donkere gevelsteen, crepi erboven."""
    if not MODERN:
        return steen(naam, x0, x1, 0, y1, z0, z1)
    steen(naam + "-sokkel", x0, x1, 0, FH, z0, z1, "sokkel")
    return steen(naam, x0, x1, FH, y1, z0, z1, "crepiapp")


def app_stijl(a0, a1):
    """Middenstijl zoals de live unit (IsoHouse3D gevelGaten): na 1990 pas boven 1,9 m."""
    return (a1 - a0 > 1.9) if MODERN else None


def dakrand(x0, x1, z0, z1, y):
    """Plat dak zoals de live unit (IsoHouse3D, dakBouw plat): een zinken rand van
    42 cm met een opstaande lip, grind ertussen. Zo loopt de kroonlijst van het
    gebouw op exact dezelfde hoogte en in hetzelfde profiel door in die van de unit."""
    e = 0.08
    blok("dakrand", x0 - e, x1 + e, y, y + 0.3, z0 - e, z1 + e, M["zinkrand"])
    for a in ((x0 - e, x1 + e, z0 - e, z0 + 0.2), (x0 - e, x1 + e, z1 - 0.2, z1 + e),
              (x0 - e, x0 + 0.2, z0 + 0.2, z1 - 0.2), (x1 - 0.2, x1 + e, z0 + 0.2, z1 - 0.2)):
        blok("dakrand-lip", a[0], a[1], y + 0.3, y + 0.46, a[2], a[3], M["zinkrand"])
    a0, a1, b0, b1 = x0 + 0.2, x1 - 0.2, z0 + 0.2, z1 - 0.2
    mesh("grind", [V(a0, y + 0.36, b0), V(a1, y + 0.36, b0), V(a1, y + 0.36, b1), V(a0, y + 0.36, b1)], [(0, 3, 2, 1)], M["grind"],
         uvs=[(u / 0.5, v / 0.5) for u, v in ((a0, b0), (a0, b1), (a1, b1), (a1, b0))])


def band(x0, x1, y, voor=True, zij=None):
    """De vloerplaat in de gevel: arduin, zoals de onderste plaat van de live unit."""
    if voor:
        blok("band", x0, x1, y, y + 0.3, F, F + 0.012, M["arduin"])
    if zij is not None:
        blok("band", zij, zij + 0.012, y, y + 0.3, -T, F + 0.012, M["arduin"])


def app_ramen(v, terras=False):
    """De voorramen van een appartement zoals de live unit ze krijgt (huis3d/woning.ts:
    gevelKolommen en raamMaat, zonder voordeur in de gevel): een kolomraster over de
    breedte, beneden breed en laag, boven smaller. Met `terras` zijn het raamdeuren.
    Geeft (a0, a1, borstwering, bovenlicht, latei) vanaf de binnenkant van de linkermuur.
    Het plan laat soms een kolom weg (een keuken tegen de gevel) of maakt er een hoog
    raam van; de render toont de gewone gevel. MODERN volgt raamMaat voor na1990:
    breed en tot op de vloer, latei 2,35 m beneden, geen bovenlicht."""
    n = 2 if W < 7 else 3 if W < 9.5 else 4
    stapw = W / n
    bw = min(1.3, stapw * 0.58)
    if MODERN:
        breed, onder, boven = (min(2.4, bw * 1.75), 0.02, 2.35) if v == 0 else (min(1.7, bw * 1.25), 0.6, 2.3)
        return [(stapw * (k + 0.5) - breed / 2, stapw * (k + 0.5) + breed / 2, onder, 0.0, boven) for k in range(n)]
    breed, onder = (min(1.75, bw * 1.3), 0.45) if v == 0 else (min(1.1, bw * 0.82), 1.0)
    if terras and v == 0:
        onder = 0.02
    kalf = 0.5 if 2.3 - onder > 1.2 and onder > 0.1 else 0.0
    return [(stapw * (k + 0.5) - breed / 2, stapw * (k + 0.5) + breed / 2, onder, kalf, 2.3) for k in range(n)]


def app_zijramen(v):
    """Ramen in de vrije zijgevel van een appartement: (z0, z1, borstwering, bovenlicht)."""
    if v == 0:
        uit = [(L * 0.3 - 0.6, L * 0.3 + 0.6, 0.9, 0.45)]
        if L > 10.5:
            uit.append((L * 0.78 - 0.45, L * 0.78 + 0.45, 0.9, 0.45))
        return uit
    c = L * 0.55 if v % 2 else L * 0.45
    return [(c - 0.5, c + 0.5, 0.9, 0.45)]


def app_laag(g, x0, yf, v, terras=False, balkons=False):
    """Ramen van één appartement in de voorgevel (x0 = binnenkant linkermuur), en
    met `balkons` een balkon voor de raamdeur van de leefruimte."""
    ramen = app_ramen(v, terras)
    for a0, a1, b0, kalf, boven in ramen:
        g.raam(x0 + a0, x0 + a1, yf + b0, yf + boven, dorpel=b0 > 0.1, kalf=kalf, stijl=app_stijl(a0, a1))
    if balkons and terras and v == 0:
        # Terras over de hele breedte, voor alle raamdeuren.
        balkon(x0 + 0.3, x0 + W - 0.3, yf - 0.02)


def balkon(x0, x1, yv, diep=1.5, naam="balkon"):
    """Balkonplaat met glazen borstwering en een paar bakken met planten. MODERN: een
    dunnere plaat in lichtgrijs architectonisch beton en een antraciet leuning."""
    blok(naam, x0, x1, yv - (0.14 if MODERN else 0.2), yv, F, F + diep, M["archbeton" if MODERN else "beton"], bevel=0.01)
    leuning = M["kader" if MODERN else "alu"]
    yb = yv + 1.0
    for a in ((x0 + 0.03, x1 - 0.03, F + diep - 0.04, F + diep - 0.02),):
        blok(naam + "-glas", a[0], a[1], yv + 0.05, yb, a[2], a[3], M["balkonglas"])
    for xx in (x0 + 0.03, x1 - 0.05):
        blok(naam + "-glas", xx, xx + 0.02, yv + 0.05, yb, F + 0.05, F + diep - 0.04, M["balkonglas"])
    blok(naam + "-leuning", x0, x1, yb, yb + 0.04, F + diep - 0.06, F + diep, leuning)
    for xx in (x0, x1 - 0.04):
        blok(naam + "-leuning", xx, xx + 0.04, yb, yb + 0.04, F, F + diep, leuning)
    if not ROUW:
        for k in range(2):
            px = x0 + 0.5 + k * (x1 - x0 - 1.0)
            blok(naam + "-bak", px - 0.3, px + 0.3, yv, yv + 0.4, F + diep - 0.55, F + diep - 0.15, M["arduin"])
            struik(px, F + diep - 0.35, random.uniform(0.5, 0.75), 0.5).location.z += yv + 0.38  # Blender z = hoogte


def unit_gevel(x0, balkons=True):
    """Voorgevel van een travee met een appartement per verdieping, met dezelfde
    gevelregels als de live unit. Gelijkvloers: tuin achteraan, dus geen balkon.
    Erboven elk een leefruimte met raamdeur en balkon; bij twee bouwlagen voor de
    unit is de bovenste laag (zoals haar duplex) slaapkamers."""
    g = Gevel("z", F, 1)
    for k in range(int(round(TOP / FH))):
        duplex_boven = BOUWLAGEN == 2 and k == int(round(TOP / FH)) - 1
        app_laag(g, x0 + T, k * FH + 0.3, 1 if duplex_boven else 0, terras=k >= 1 and not duplex_boven, balkons=balkons)


def kern(x0, x1, inkom=True):
    """Trappenhal met lift: een glazen strook over de volle hoogte en de inkom eronder."""
    steen("kern", x0, x1, 0, TOP, -T, F, "kernsteen" if MODERN else "steenapp")
    band(x0, x1, 0)
    g = Gevel("z", F, 1)
    xm = (x0 + x1) / 2
    # Trappenhal: verticale glasstrook in donker aluminium, per verdieping een regel.
    for k in range(1, int(round(TOP / FH))):
        g.raam(xm - 0.8, xm + 0.8, k * FH + 0.15, (k + 1) * FH - 0.15, dorpel=False, kader="alu")
    if inkom:
        # Inkom: dubbele glazen deur onder een luifel, brievenbussen en bellenbord ernaast.
        g.raam(xm - 0.95, xm + 0.95, 0.15, 2.6, dorpel=False, kader="alu")
        blok("inkom-dorpel", xm - 1.1, xm + 1.1, 0.0, 0.15, F, F + 0.45, M["arduin"])
        blok("luifel", x0 + 0.2, x1 - 0.2, 2.75, 2.95, F, F + 1.4, M["alu"])
        blok("brievenbussen", x0 + 0.15, x0 + 0.65, 0.5, 1.7, F, F + 0.35, M["alu"], bevel=0.01)
        blok("bellenbord", x1 - 0.45, x1 - 0.2, 1.1, 1.6, F, F + 0.03, M["alu"])
    # Liftopbouw boven het dak, achter de dakrand.
    blok("liftkoker", x0 + 0.4, x1 - 0.4, TOP, TOP + 1.3, 2.5, 5.2, M["kernsteen" if MODERN else "steenapp"])
    blok("liftkap", x0 + 0.32, x1 - 0.32, TOP + 1.3, TOP + 1.42, 2.42, 5.28, M["zinkrand"])


def app_auto(x, z, mat, lang=4.3, breed=1.8, neus=-1):
    """Een geparkeerde auto, langs de straat (lengte langs x), met de neus naar `neus`
    (-1/+1 langs x). With the car model it is the same car as on the driveways."""
    if AUTO_BRON is not None:
        lakmat = LAKKEN[int(mat[-1]) % len(LAKKEN)]
        o = auto_model(x + neus * AUTO_LENGTE / 2, z, 1, lakmat)
        # auto_model points along z; turn it to lie along x, the nose towards `neus`.
        o.rotation_euler = (0, 0, 0.0 if neus < 0 else math.pi)
        return o
    x0, x1, z0, z1 = x - lang / 2, x + lang / 2, z - breed / 2, z + breed / 2
    blok("auto", x0, x1, 0.3, 0.95, z0, z1, M[mat], bevel=0.14)
    blok("auto-ramen", x0 + 1.0, x1 - 0.8, 0.9, 1.42, z0 + 0.12, z1 - 0.12, M["glas"], bevel=0.12)
    blok("auto-dak", x0 + 1.15, x1 - 0.95, 1.38, 1.46, z0 + 0.16, z1 - 0.16, M[mat], bevel=0.03)
    for wx in (x0 + 0.8, x1 - 0.8):
        for a, b in ((z0 - 0.01, z0 + 0.22), (z1 - 0.22, z1 + 0.01)):
            cilinder("wiel", (wx, 0.32, a), (wx, 0.32, b), 0.32, M["band"], 20)


def fietsrek(x, z, n=4):
    for k in range(n):
        px = x + k * 0.8
        for dz in (-0.35, 0.35):
            cilinder("fietsrek", (px, 0.12, z + dz), (px, 0.8, z + dz), 0.025, M["fietsrek"], 8)
        cilinder("fietsrek", (px, 0.8, z - 0.35), (px, 0.8, z + 0.35), 0.025, M["fietsrek"], 8)


def lantaarn(lx, lz, r=1):
    """Lantaarnpaal zoals in straat(); de arm wijst naar de rijweg (r = +1 of -1 langs z)."""
    cilinder("lantaarn", (lx, 0.12, lz), (lx, 6.2, lz), 0.08, M["paal"], 16)
    blok("lantaarn-arm", lx - 0.04, lx + 0.04, 6.05, 6.13, lz, lz + 1.0 * r, M["paal"])
    blok("lantaarn-kop", lx - 0.16, lx + 0.16, 5.95, 6.12, lz + 0.8 * r, lz + 1.4 * r, M["paal"], bevel=0.04)
    blok("lantaarn-glas", lx - 0.13, lx + 0.13, 5.93, 5.96, lz + 0.85 * r, lz + 1.35 * r, M["lamp"])


def omgeving_appartement():
    straat()

    # ── A: de twee bouwlagen onder de live unit ──
    gevelmassa("onder", -T, W + T, YU, -T, F)
    for k in (0, 1):
        band(-T, W + T, k * FH, zij=W + T)
    g = Gevel("z", F, 1)
    zij = Gevel("x", W + T, 1)
    # Eerste verdieping: een appartement met dezelfde gevel als de unit erboven
    # (leefruimte met raamdeur en balkon), ook in de zijgevel.
    app_laag(g, 0.0, FH + 0.3, 0, terras=True, balkons=BALKON)
    for z0_, z1_, b0, kalf in app_zijramen(0):
        zij.raam(z0_, z1_, FH + 0.3 + b0, FH + 0.3 + 2.3, kalf=0.0 if MODERN else kalf, stijl=app_stijl(z0_, z1_))
    # Gelijkvloers: fietsenberging links, garagepoort rechts (hellingbaan binnen naar de kelder).
    g.raam(1.0, 2.1, 0.3, 2.45, dorpel=False, kader="alu")
    blok("garagepoort", W - 4.4, W - 0.6, 0.0, 2.45, F, F + 0.03, M["poort"])
    for a0, a1, b0, b1 in ((W - 4.5, W - 4.4, 0, 2.55), (W - 0.6, W - 0.5, 0, 2.55), (W - 4.4, W - 0.6, 2.45, 2.55)):
        blok("garagekader", a0, a1, b0, b1, F, F + 0.05, M["alu"])
    for cz in (2.5, 5.0, 7.5):
        zij.raam(cz - 0.9, cz + 0.9, 1.7, 2.5, kader="alu")  # hoge ramen van de fietsenberging
    # Regenpijp van de unit (IsoHouse3D: afvoer op x = w + T + 0.06) loopt door tot de grond.
    cilinder("afvoer", (W + T + 0.06, 0.05, L + T - 0.3), (W + T + 0.06, YU + 0.05, L + T - 0.3), 0.045, M["zink"], 10)
    verhard("inrit", W - 4.5, W - 0.5, F, PAD0, M["oprit"], 0.125)
    # Terras van de unit over haar hele breedte: de voorramen van haar onderste laag
    # zijn raamdeuren (huis3d/woning.ts: ramenVan). Het staat vóór de gevel en komt
    # dus in de voorlaag: het vervaagt als de unit opengaat.
    if BALKON:
        balkon(0.3, W + T, YU + 0.28, diep=1.6, naam="terras")

    # ── links: trappenhal, units, tweede trappenhal, unit, dan het volgende blok ──
    x = -T
    traveeen = [("kern", KERN), ("unit", UB), ("unit", UB), ("kern", KERN), ("unit", UB)]
    for i, (soort, b) in enumerate(traveeen):
        x0, x1 = x - b, x
        if soort == "kern":
            kern(x0, x1)
        else:
            gevelmassa("unit", x0, x1, TOP, -T, F)
            for k in range(int(round(TOP / FH))):
                # MODERN: de crepi loopt boven de vloer van de unit door zoals bij haar
                # (IsoHouse3D plaat: alleen de onderste vloerplaat is arduin).
                if not MODERN or k * FH <= YU + 0.01:
                    band(x0, x1, k * FH)
            unit_gevel(x0, balkons=BALKON)
            # Plantvak voor de ramen van de gelijkvloerse unit.
            verhard("plantvak", x0 + 0.4, x1 - 0.4, F + 0.15, F + 1.0, M["schors"], 0.16)
            if not ROUW:
                haag(x0 + 0.4, x1 - 0.4, F + 0.75, F + 1.1, 0.7, 1800)
        x = x0
    xl = x
    dakrand(xl, -T, -T, F, TOP)

    # Het gebouw zelf: geen gras eronder. Voorzone tussen gevel en voetpad: tegels.
    UIT.append((xl - 0.05, W + T + 0.05, -T - 0.05, F + 0.05))
    verhard("voorzone", xl, W + T, F, PAD0, M["pad"], 0.12)

    # Het volgende blok: oudere rijwoningen met zadeldak op dezelfde rooilijn, elk
    # met een smalle voortuin en een achtertuin, zoals de percelen in de andere straten.
    bx = xl
    i = 0
    while bx > -60 and in_beeld(bx - 8, bx, *zr(1, 0, EIND), 14):
        bw = [6.0, 5.5, 6.5, 7.0][i % 4] + 2 * T
        kavel(i, 1, bx - bw, bx, bx - bw, bx, deur_rechts=i % 2 == 0)
        bx -= bw
        i += 1

    # ── rechts: een pleintje met banken en twee bomen, een gazon erachter ──
    XR = W + T + 14.0
    verhard("plein", W + T, XR, F - 3.5, PAD0, M["terras"], 0.12)
    verhard("plein-pad", W + T, W + T + 2.0, -T - 8, F - 3.5, M["terras"], 0.12)
    for bx_ in (W + T + 4.0, W + T + 8.5):
        blok("bank", bx_, bx_ + 1.8, 0.42, 0.48, F - 3.2, F - 2.75, M["paaltje"])
        blok("bank-rug", bx_, bx_ + 1.8, 0.48, 0.85, F - 3.25, F - 3.17, M["paaltje"])
        for px in (bx_ + 0.15, bx_ + 1.55):
            blok("bank-poot", px, px + 0.1, 0.12, 0.42, F - 3.15, F - 2.8, M["paal"])
    zaad("plein", BOUWLAGEN, PERIODE)
    for bx_ in (W + T + 6.8, W + T + 11.3):
        verhard("plantvak", bx_ - 0.8, bx_ + 0.8, F - 1.6, F, M["schors"], 0.13)
        blok("plantvak-rand", bx_ - 0.85, bx_ + 0.85, 0.0, 0.22, F - 1.65, F + 0.05, M["boord"])
        if not ROUW:
            plaats(BOMEN[3], bx_, F - 0.8, random.uniform(5.5, 6.5))
    fietsrek(W + T + 2.6, F + 0.6, 5)
    rx = XR
    i = 0
    while rx < W + 60 and in_beeld(rx, rx + 8, *zr(1, 0, EIND), 14):
        bw = [6.5, 6.0, 7.0, 5.5][i % 4] + 2 * T
        kavel(i, 1, rx, rx + bw, rx, rx + bw, vrij_l=i == 0, links_af=i == 0, deur_rechts=i % 2 == 1)
        rx += bw
        i += 1

    # ── binnenplaats: privétuintjes van de gelijkvloerse units, gedeeld groen erachter ──
    ZB = -T - 8.0  # einde van de privétuintjes
    verhard("koer", -T, W + T, -T - 4, -T, M["terras"], 0.12)
    x = -T
    zaad("koer", BOUWLAGEN, PERIODE)
    for soort, b in traveeen:
        x0, x1 = x - b, x
        if soort == "unit":
            verhard("terras-b", x0 + 0.3, x1 - 0.3, -T - 3.0, -T, M["terras"], 0.13)
            if not ROUW:
                scherm_z(x0, -T, -T - 3.2)
                haag(x0 - 0.25, x0 + 0.25, ZB, -T - 3.2, 1.6, 1300)
                haag(x0, x1, ZB - 0.5, ZB, 1.2, 1300)
                plaats(TUINSET, (x0 + x1) / 2, -T - 1.6, 0.95, hoek=random.random() * 0.6)
                border(x0 + 0.4, x0 + 1.2, -T - 3.6, ZB - 0.8, 2)
        else:
            verhard("koerpad", x0 + 0.6, x1 - 0.6, ZB - 0.5, -T, M["pad"], 0.12)
        x = x0
    if not ROUW:
        haag(xl, W + T + 2.0, *zr(1, EIND - 0.7, EIND), 1.9, 1300)
        zaad("eilandbomen", BOUWLAGEN, PERIODE)
        for bx_, bz_ in ((-9.0, -12.5), (-24.0, -12.0), (W - 2.0, -9.5), (-36.0, -12.5)):
            # Iets in de grond: de eilandbomen hebben een lichte wortelvoet die op een gazon als vlek leest.
            plaats(random.choice(BOMEN[:2]), bx_, bz_, random.uniform(6.5, 8.5), y=-0.15)

    # ── straatmeubilair ──
    lz = BOORD0 - 0.35
    for lx in (-14.0, W + T + 8.0, -38.0):
        lantaarn(lx, lz)
    fietsrek(-T - KERN - 1.5, PAD0 + 0.5, 4)
    # Parkeerstrook: auto's en bomen in plantvakken, om beurten. Straatbomen zijn
    # rechte, opgekroonde bomen (tree_small_02), geen scheve eilandbomen.
    pz = (PARK0 + FIETS0) / 2
    vakken = [(-52, "boom"), (-44, "auto1"), (-38.5, "auto0"), (-33, "boom"), (-26, "auto2"), (-20.5, "boom"),
              (-14, "auto3"), (-6.5, "boom"), (0.5, "auto1"), (6.0, "auto0"), (13.5, "boom"), (21, "auto2"), (28, "boom")]

    def straatboom(vx, z0, z1, pz_):
        verhard("boomvak", vx - 0.9, vx + 0.9, z0 + 0.15, z1 - 0.15, M["schors"], 0.02)
        blok("boomvak-rand", vx - 0.95, vx + 0.95, 0, 0.1, z0 + 0.1, z1 - 0.1, M["boord"])
        if not ROUW:
            zaad("straatboom", BOUWLAGEN, PERIODE, vx)
            plaats(BOMEN[3], vx, pz_, random.uniform(7.0, 8.5))
            for k in range(2):
                struik(vx + random.uniform(-0.5, 0.5), pz_ + random.uniform(-0.4, 0.4), random.uniform(0.3, 0.5), 0.5)

    for vx, wat in vakken:
        if not in_beeld(vx - 3, vx + 3, pz - 2, pz + 2, 10):
            continue
        if wat == "boom":
            straatboom(vx, PARK0, FIETS0, pz)
        else:
            app_auto(vx, pz, wat)
    # De overkant: rijwoningen met een smalle voortuin, ook met langsparkeren.
    ox = -60.0
    i = 0
    while ox < W + 60:
        bw = [6.0, 7.0, 6.5, 5.5, 8.0][i % 5] + 2 * T
        kavel(i, -1, ox, ox + bw, ox, ox + bw, deur_rechts=i % 2 == 0, links_af=i == 0)
        ox += bw
        i += 1
    pz2 = (FIETS1 + PARK1) / 2
    for vx, wat in ((-30, "auto0"), (-21, "boom"), (-12, "auto2"), (-4, "boom"), (3, "auto1"), (10, "boom"), (17, "auto3")):
        if not in_beeld(vx - 3, vx + 3, pz2 - 2, pz2 + 2, 10):
            continue
        if wat == "boom":
            straatboom(vx, FIETS1, PARK1, pz2)
        else:
            app_auto(vx, pz2, wat, neus=1)  # the far side drives the other way
    for lx in (-26.0, W + 1.0):
        lantaarn(lx, BOORD1 + 0.35, -1)

    if not ROUW:
        # Gazon met echte sprieten, weiland achter de tuinen, bomenrij op de grens: zoals straat().
        gz = gazon("gazon", -60, W + 60, zs(1, EIND), PAD0 - 0.02, UIT)
        verspreid(gz, GAZON, 1300, (0.7, 1.35), hou_basis=False, rechtop=True)
        gz2 = gazon("gazon-over", -60, W + 60, PAD1 + 0.02, zs(-1, EIND), UIT)
        verspreid(gz2, GAZON, 1300, (0.7, 1.35), hou_basis=False, rechtop=True)
        for kant in (1, -1):
            wd = gazon("weide", -60, W + 60, *zr(kant, EIND, EIND + 16), [])
            verspreid(wd, WEIDE, 260, (0.7, 1.4), hou_basis=False, rechtop=True)
            zaad("bomenrij-app", BOUWLAGEN, PERIODE, kant)
            x = -60
            while x < W + 60:
                bx_, bz_ = x + random.uniform(-1.5, 1.5), zs(kant, EIND + 3.5 + random.uniform(-1, 1))
                if in_beeld(bx_ - 4, bx_ + 4, bz_ - 4, bz_ + 4, 14):
                    plaats(random.choice(BOMEN[:2]), bx_, bz_, random.uniform(10, 13), y=-0.2)
                x += random.uniform(7, 10)

    # De live unit werpt schaduw in de render (op de binnenplaats en de buren) maar
    # is er zelf niet in te zien: dat doet de live geometrie.
    schim = blok("unit-schaduw", -T, W + T, YU, TOP + 0.42, -T, F, M["beton"])
    for attr in ("visible_camera", "visible_diffuse", "visible_glossy", "visible_transmission", "visible_volume_scatter"):
        setattr(schim, attr, False)

    if CONTROLE:
        # De live doos van de unit (IsoHouse3D: -T..w+T, 0..daktop + dakrand, -T..l+T) als rood draadmodel.
        rood = bpy.data.materials.new("controle")
        rood.use_nodes = True
        nt = rood.node_tree
        em = nt.nodes.new("ShaderNodeEmission")
        em.inputs["Color"].default_value = (1, 0, 0, 1)
        em.inputs["Strength"].default_value = 4
        nt.links.new(em.outputs[0], nt.nodes["Material Output"].inputs[0])
        d = 0.015
        xs_, ys_, zs__ = (-T, W + T), (YU, TOP), (-T, F)
        for yy in ys_:
            for zz in zs__:
                blok("draad", xs_[0], xs_[1], yy - d, yy + d, zz - d, zz + d, rood)
            for xx in xs_:
                blok("draad", xx - d, xx + d, yy - d, yy + d, zs__[0], zs__[1], rood)
        for xx in xs_:
            for zz in zs__:
                blok("draad", xx - d, xx + d, ys_[0], ys_[1], zz - d, zz + d, rood)


if APP:
    omgeving_appartement()
else:
    omgeving()


# ───────────────────────── licht en camera ─────────────────────────

w = bpy.data.worlds.new("lucht")
sc.world = w
w.use_nodes = True
bg = w.node_tree.nodes["Background"]
bg.inputs["Color"].default_value = (*srgb("#b7cbe2"), 1)
bg.inputs["Strength"].default_value = 1.05
# In spiegelingen (autolak, ruiten) een echte lucht: lichte horizon, blauwer zenit en
# een donkere grond eronder. Een effen lucht gaf vlakke, plastieken auto's. Alleen voor
# glossy-stralen, zodat de belichting van de scène dezelfde blijft.
wn, wl = w.node_tree.nodes, w.node_tree.links
tc = wn.new("ShaderNodeTexCoord")
sep = wn.new("ShaderNodeSeparateXYZ")
wl.new(tc.outputs["Generated"], sep.inputs[0])
ramp = wn.new("ShaderNodeValToRGB")
ramp.color_ramp.interpolation = "EASE"
els = ramp.color_ramp.elements
els[0].position, els[0].color = 0.44, (*srgb("#3d4238"), 1)
els[1].position, els[1].color = 1.0, (*srgb("#5f8ac0"), 1)
for pos, kl in ((0.495, "#7d8577"), (0.505, "#eef2f4"), (0.6, "#c7d8ea")):
    e = els.new(pos)
    e.color = (*srgb(kl), 1)
mapr = wn.new("ShaderNodeMapRange")
mapr.inputs["From Min"].default_value = -1.0
wl.new(sep.outputs["Z"], mapr.inputs["Value"])
wl.new(mapr.outputs["Result"], ramp.inputs["Fac"])
lp = wn.new("ShaderNodeLightPath")
mix = wn.new("ShaderNodeMix")
mix.data_type = "RGBA"
mix.inputs[6].default_value = (*srgb("#b7cbe2"), 1)
wl.new(ramp.outputs["Color"], mix.inputs[7])
wl.new(lp.outputs["Is Glossy Ray"], mix.inputs["Factor"])
wl.new(mix.outputs[2], bg.inputs["Color"])

# Zelfde zon als IsoHouse3D: rechtsvoor en hoog, richting (11, 24, 6) in three.js, en net als
# daar meegedraaid met de hoek (hoekAz - 45°), zodat de schaduwen in de render vallen zoals
# die van de live woning.
zon = bpy.data.lights.new("zon", "SUN")
zon.energy = 4.6
zon.angle = math.radians(2.5)
zon.color = srgb("#fff3e2")
zo = bpy.data.objects.new("zon", zon)
sc.collection.objects.link(zo)
_ROT = math.atan2(SX, SZ) - math.pi / 4  # hoekAz: atan2(sin, cos) van de kijkrichting
_CR, _SN = math.cos(_ROT), math.sin(_ROT)
zo.rotation_euler = V(11 * _CR + 6 * _SN, 24, -11 * _SN + 6 * _CR).to_track_quat("Z", "Y").to_euler()

KIJK = V(*_K)
RECHTS = V(*_R)
OP = V(*_O)
DOEL = V(*_DOEL)
cam = bpy.data.cameras.new("cam")
cam.type = "ORTHO"
cam.ortho_scale = SCHAAL
cam.clip_end = 300
co = bpy.data.objects.new("cam", cam)
sc.collection.objects.link(co)
co.location = DOEL + KIJK * 80
co.rotation_euler = (-KIJK).to_track_quat("-Z", "Y").to_euler()
sc.camera = co


# Alle paren hoekpunten: een overmaat aan assen is geen fout, en zo hangt het niet af van de volgorde.
RIBBEN = [(i, j) for i in range(8) for j in range(i + 1, 8)]


def gescheiden(a, b):
    """Raken twee dozen (elk 8 hoekpunten, Blender-coördinaten) elkaar op het scherm niet?
    Loodrecht op de verbindingen tussen hoekpunten liggen alle scheidende assen van hun omtrek."""
    pa = [(p.dot(RECHTS), p.dot(OP)) for p in a]
    pb = [(p.dot(RECHTS), p.dot(OP)) for p in b]
    for pts in (pa, pb):
        for i, j in RIBBEN:
            dx, dy = pts[j][0] - pts[i][0], pts[j][1] - pts[i][1]
            if abs(dx) + abs(dy) < 1e-9:
                continue
            nx, ny = -dy, dx
            ra = [x * nx + y * ny for x, y in pa]
            rb = [x * nx + y * ny for x, y in pb]
            if max(ra) < min(rb) - 1e-6 or max(rb) < min(ra) - 1e-6:
                return True
    return False


def sorteer_voor():
    """Zet in de collectie 'voor' wat de live woning kan overlappen.

    Hieronder voor voor-rechts beschreven; voor een andere HOEK gelden dezelfde regels
    gespiegeld (SX, SZ): rechts wordt links, de voorgevel de achtergevel.
    De camera kijkt van +x, +y en +z. Een object dat helemaal rechts van de woning
    (x > w + T) of vóór haar voorgevel (z > F) staat, kan nooit achter haar zitten:
    elke kijkstraal naar de camera blijft aan die kant van het gevelvlak. Staat zo'n
    object op het scherm over de woning, dan hoort het in de voorlaag. Wat plat op
    de grond ligt (oprit, gazon) kan de woning niet bedekken en blijft achter, anders
    zou de voorlaag de live schaduw van de woning op de oprit overschilderen."""
    hoog = 4 * FH + 4.2 + 1.2  # hoogste live woning: vier bouwlagen plus nok en schouw
    if APP:
        hoog = BOUWLAGEN * FH + 0.5  # plat dak met dakrand
    hoeken = [V(x, y, z) for x in (-T, W + T) for y in (YU, YU + hoog) for z in (-T, F)]

    def scherm(pts):
        us = [p.dot(RECHTS) for p in pts]
        vs = [p.dot(OP) for p in pts]
        return min(us), max(us), min(vs), max(vs)

    hu0, hu1, hv0, hv1 = scherm(hoeken)
    dg = bpy.context.evaluated_depsgraph_get()
    n = weg = 0
    for o in list(col_achter.objects):
        if o.type != "MESH" or o.hide_render:
            continue
        ev = o.evaluated_get(dg)
        pts = [ev.matrix_world @ Vector(c) for c in ev.bound_box]
        xs = [p.x for p in pts]
        zs_ = [-p.y for p in pts]
        ys = [p.z for p in pts]
        if max(ys) < 0.3:
            continue
        # Helemaal links van de woning (x <= -T) kan nooit vóór haar staan: de camera kijkt
        # van +x, dus elke kijkstraal vanaf zo'n object gaat de woning in of erlangs, nooit
        # ervoor. De gevel van de buur aan de gemene muur ligt precies in het vlak van de
        # voorgevel (z = F) en kwam door de test hieronder in de voorlaag; daar schilderde
        # hij een strook baksteen over de oversteek van het live dak.
        # (Gespiegeld: x0/x1 en z0/z1 in de kijkrichting van deze hoek.)
        ux = [x * SX for x in xs]
        uz = [z * SZ for z in zs_]
        x_ver, x_dicht = (-T, W + T) if SX > 0 else (-(W + T), T)
        z_dicht = F if SZ > 0 else T
        if max(ux) < x_ver + 0.01:
            continue
        # Met marge: een buur die precies tegen de zijgevel staat begint op x = W + T. Met
        # een strikte vergelijking viel zijn dak in de achterlaag en zijn puntgevel in de
        # voorlaag, en stak er een driehoek baksteen door het dak van de woning.
        if not (min(ux) > x_dicht - 0.05 or min(uz) > z_dicht - 0.05):
            continue
        u0, u1, v0, v1 = scherm(pts)
        if u1 < hu0 or u0 > hu1 or v1 < hv0 or v0 > hv1:
            continue
        # Bij een appartement liggen de gevels eronder in hetzelfde vlak als de unit,
        # en vallen ze binnen haar rechthoek op het scherm zonder haar te raken: test
        # dan de echte omtrek (scheidende assen langs de ribben van beide dozen).
        if APP and gescheiden(pts, hoeken):
            continue
        # Vanuit een achterhoek staan de boom in de eigen achtertuin en de bomenrij erachter
        # tussen de camera en de achtergevel: hun kruinen bedekten in de voorlaag de halve
        # woning (rijwoning-b75-ar). Vooraan zet de straat daar ook niets (geen sierboom of
        # auto voor de gevel van de live woning); die bomen vallen hier dus weg.
        if SZ < 0 and o.data in BOOM_DATA:
            o.hide_render = True
            weg += 1
            continue
        link(o, voor=True)
        n += 1
    print("voor:", n, "objecten,", weg, "bomen weg")


def doorsnijden():
    """SNEDE: the two neighbours on the camera side as an architect's section, so the opened house
    stays in view and the row still reads as one street.

    Only that side: the camera looks from SX, so only the houses against that side wall can stand
    between it and the opened house. The row on the other side and across the street stay whole
    (Brent 04-12-2026: cutting them all made the street look cheap). Two of them: behind the full
    roof of the next house most of a single cut one was hidden (Brent 15-12-2026).

    They are cut level at the height of the live house's own cut walls (yf + HC, maten.ts), so
    they read as one floor plan; the wall on the far side stands to the ceiling, like the live
    house's. Two earlier cuts failed. Level at the *ceiling*, under a grey lid, it still hid a strip
    of the open room (Brent 10-12-2026). Only the part in the line of sight, with faces along the
    view, hid nothing, but those faces cannot be seen either: the rest of its roof seemed to run on
    behind and under the live house, which looked as if it floated (Brent 15-12-2026).

    The houses are EMPTY: walls, floors, windows and stairs, never furniture or a kitchen (Brent
    15-12-2026), so the eye stays on the visitor's own house."""
    eigen_rij = [h for h in BUURHUIZEN if h[2] < L and h[3] > 0]
    naast = [h for h in eigen_rij if (h[0] >= W - 0.01 if SX > 0 else h[1] <= 0.01)]
    naast.sort(key=lambda h: h[0] * SX)
    # A semi-detached pair: only the attached half. The next pair stands a drive further on, clear of it.
    hoeveel = 2 if BUREN == 2 else 1
    assert len(naast) >= hoeveel, "geen buren aan de camerakant"
    M["snede"] = kleur("snede", srgb("#2a2422"), 0.95)  # IsoHouse3D "snede"
    M["binnen"] = kleur("binnen", srgb("#efe3d1"), 0.9)  # plaster, palet.ts "wit"
    M["achterwand"] = kleur("achterwand", srgb("#221f1d"), 0.95)  # seen through the windows: dark, as before
    M["trede"] = kleur("trede", srgb("#c4a684"), 0.55)  # IsoHouse3D "trede"
    M["trapzij"] = kleur("trapzij", srgb("#7d6352"), 0.65)  # IsoHouse3D "trapzij"
    M["leuning"] = kleur("leuning", srgb("#2a2422"), 0.5)  # IsoHouse3D "leuning"
    M["plint"] = kleur("plint", srgb("#f7f3ec"), 0.6)  # skirting, door frames and doors
    # In the stairwell no light comes in through the closed storey below: its own materials, lit a little.
    for n_, hex_ in (("gat-trede", "#c4a684"), ("gat-trapzij", "#7d6352"), ("gat-wand", "#d9cbb6")):
        M[n_] = kleur(n_, srgb(hex_), 0.7)
        pb = M[n_].node_tree.nodes["Principled BSDF"]
        pb.inputs["Emission Color"].default_value = (*srgb(hex_), 1)
        pb.inputs["Emission Strength"].default_value = 0.45
    for v in ("planken", "visgraat", "tegelwarm"):
        M[f"vloer-{v}"] = tegel(f"vloer-{v}", f"{REPO}/public/simulator/3d/interieur/{v}.webp", 0.6, reliëf=0.15)
    M["accent0"] = kleur("accent0", srgb("#dba98a"), 0.9)  # warm, like the live living room
    M["accent1"] = kleur("accent1", srgb("#b3bea0"), 0.9)  # palet.ts "salie"
    for nr, h in enumerate(naast[:hoeveel]):
        snijd_huis(nr, *h)


# Metres a floor tile covers (Interieur.tsx: PERIODE).
VLOERMAAT = {"planken": (1.2, 2.0), "visgraat": (1.2, 1.2), "tegelwarm": (2.4, 2.4)}
# The roof's parts of the skin, and the rain pipe: they go wherever they rise above the cut, also on the far side.
DAKDELEN = ("dak", "boei", "goot", "nok", "windveer", "schouw", "schouwkap", "puntgevel", "afvoer")


def snijd_huis(nr, x0, x1, z0, z1, kant, naam, deur_rechts):
    """Cuts one neighbour (doorsnijden). The house is a hollow shell (brick and tiles have no
    thickness), so its walls, inner walls and floor are built just behind its skin.

    Selected by place, not by name: a house's windows and doors are called "glas", "kader" and so
    on without the house in it. Trees, cars and hedges stand off its footprint and stay."""
    import bmesh
    fl = (SNEDE - 1) * FH + 0.3  # the storey's floor (maten.ts: yf = act·FH + SLAB)
    y0 = fl + 1.1  # its walls' cut (yf + HC): the house is open from here
    h = LAGEN * FH
    y1 = min(fl + 2.6, h - 0.02)  # the far wall's: the storey's ceiling, just under the eaves
    e, TW, TIN = 0.012, T, 0.12  # skin gap, outer and inner wall
    zver, zin = (z0, z0 + TW) if SZ > 0 else (z1, z1 - TW)  # the far wall: its outside and inside
    to3 = lambda q: Vector((q.x, q.z, -q.y))

    def weggesneden(p, dakdeel):
        """Is this point (three.js) in the part that goes?"""
        ver = (p.z - zin) * SZ < 0 and not dakdeel
        return p.y > (y1 if ver else y0)

    # 1. The skin: split along the cut's faces, then what lies in the cut goes.
    weg, n = [], 0
    for o in list(col_achter.objects):
        if o.type != "MESH" or o.hide_render:
            continue
        pts = [to3(o.matrix_world @ Vector(c)) for c in o.bound_box]
        cx, cz = sum(p.x for p in pts) / 8, sum(p.z for p in pts) / 8
        # Tight along the row: the next house's door frame stands 0.6 m from the shared wall.
        # Its own parts a little wider: the barge board of a free gable hangs past it, and stayed in
        # the air. Only near by: every pair down the street has a house of this name.
        over = 0.9 if o.name.startswith(f"{naam}-") else 0.05
        if not (x0 - over <= cx <= x1 + over and z0 - 0.7 <= cz <= z1 + 0.7):
            continue
        # A part named after another house stays, even on the shared wall: the next house's
        # gable stands on the cut one's boundary, and cutting it left a hole through which the
        # inside of that roof showed, a brown triangle over the cut (Mac mini, 04-12-2026).
        if o.name.startswith("huis") and not o.name.startswith(f"{naam}-"):
            continue
        plint = o.name.startswith(f"{naam}-plint")
        if max(p.y for p in pts) < y0 and not plint:
            continue
        dakdeel = o.name.startswith("huis") and o.name.split(".")[0].rsplit("-", 1)[-1] in DAKDELEN
        if o.data.users > 1:
            o.data = o.data.copy()
        o.data.transform(o.matrix_world)
        o.matrix_world.identity()
        bm = bmesh.new()
        bm.from_mesh(o.data)
        # The plinth is one closed block under the whole house, its top 2 cm over the ground
        # floor: open it inside the walls, or every room has a grey stone floor.
        vlakken = ((V(x0, 0, 0), V(1, 0, 0)), (V(x1, 0, 0), V(1, 0, 0)), (V(0, 0, z0), V(0, 0, 1)), (V(0, 0, z1), V(0, 0, 1))) if plint else \
            ((V(0, y0, 0), V(0, 1, 0)), (V(0, y1, 0), V(0, 1, 0)), (V(0, 0, zin), V(0, 0, 1)))
        for co, no in vlakken:
            bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=co, plane_no=no)
        if plint:
            binnen = lambda c: x0 < c.x < x1 and z0 < c.z < z1
            dood = [f for f in bm.faces if abs(f.normal.z) > 0.9 and binnen(to3(f.calc_center_median()))]
        else:
            dood = [f for f in bm.faces if weggesneden(to3(f.calc_center_median()), dakdeel)]
        if dood:
            bmesh.ops.delete(bm, geom=dood, context="FACES")
            n += 1
        bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context="VERTS")
        bm.to_mesh(o.data)
        bm.free()
        if len(o.data.polygons) == 0:
            weg.append(o)
    for o in weg:
        bpy.data.objects.remove(o, do_unlink=True)

    # 2. The walls and the floor, 12 mm behind the skin so nothing is coplanar with it. Plain boxes
    # at their final height, their tops in the section colour, that touch and never overlap. They
    # were full-height solids cut by a boolean before; that dropped the far wall's inside on the
    # first floor and showed its black back (15-12-2026).
    zm = (z0 + z1) / 2
    sa, sb, sza, szb = x0 + e, x1 - e, z0 + e, z1 - e  # their outside
    xi0, xi1, zi0, zi1 = x0 + TW, x1 - TW, z0 + TW, z1 - TW
    verts, faces, soorten = [], [], []

    def kist(xl, xr, yl, yr, zl, zr, boven="snede"):
        (xl, xr), (zl, zr), k = sorted((xl, xr)), sorted((zl, zr)), len(verts)
        verts.extend(V(x, y, z) for y in (yl, yr) for x, z in ((xl, zr), (xr, zr), (xr, zl), (xl, zl)))
        buiten = lambda w, *randen: "achterwand" if any(abs(w - r_) < 1e-6 for r_ in randen) else "binnen"
        for f, m_ in (((3, 2, 1, 0), "achterwand"), ((4, 5, 6, 7), boven),
                      ((0, 1, 5, 4), buiten(zr, szb)), ((2, 3, 7, 6), buiten(zl, sza)),
                      ((1, 2, 6, 5), buiten(xr, sb)), ((3, 0, 4, 7), buiten(xl, sa))):
            faces.append(tuple(k + i for i in f))
            soorten.append(m_)

    f0 = fl - 0.25
    zvoor = zi1 if kant > 0 else zi0  # the street wall's inside
    zachter = zi0 if kant > 0 else zi1
    ux = (lambda u: xi1 - u) if deur_rechts else (lambda u: xi0 + u)
    dz = lambda d: zvoor - kant * d
    breed, diep = xi1 - xi0, abs(zvoor - zachter)

    def gaten_langs(a, b, gaten):
        """The stretches of [a, b] between the openings (door holes in a wall)."""
        stukken, p_ = [], a
        for g0, g1 in sorted(gaten):
            if g0 > p_:
                stukken.append((p_, g0))
            p_ = max(p_, g1)
        if p_ < b:
            stukken.append((p_, b))
        return stukken

    # Front and back wall, the full width, and the two party walls between them. The street wall
    # leaves the front door open: run on behind the door it showed a dark slab in the doorway
    # with the section colour over it (Brent 18-12-2026).
    # Only where the street wall is the near one, cut low: as the far wall it stands full height,
    # and the gap showed the brick around the door; there the door is drawn on it (below).
    deuren = []
    if SNEDE == 1 and (kant > 0) == (SZ > 0):
        for as_, vast, u0, u1, b0, b1, soort in OPENINGEN:
            if soort == "deur" and as_ == "z" and x0 < (u0 + u1) / 2 < x1 and abs(vast - (z1 if kant > 0 else z0)) < 0.01:
                deuren.append((u0 - 0.06, u1 + 0.06))
    for zl, zr_ in ((zi1, szb), (sza, zi0)):
        straat = (zl == zi1) == (kant > 0)
        ver = (zl == zi1) == (SZ < 0)
        for xa, xb in gaten_langs(sa, sb, deuren if straat else []):
            kist(xa, xb, f0, y1 if ver else y0, zl, zr_)
        if straat:
            for xa, xb in deuren:  # the threshold, at the floor
                kist(xa, xb, f0, fl, zl, zr_, boven="binnen")
    kist(sa, xi0, f0, y0, zi0, zi1)
    kist(xi1, sb, f0, y0, zi0, zi1)

    # A plan of its own, not the live house's: Brent wants the neighbours logical and complete, but
    # not a copy of the visitor's house, and with the stairs across the house in both the ground
    # floors looked the same (18-12-2026). Here the stairs run from the street to the garden.
    #   Down: a short hall with the toilet behind it, the living room beside them and on to the
    #     garden, a kitchen on the garden with the stairs along its wall.
    #   Up: two bedrooms on the street, a landing, a bedroom and the bathroom on the garden.
    # s = metres from the shared wall with the live house. The stairs stand at least their own
    # height from that wall, so nothing of the live house disappears behind them.
    deel = xi0 if SX > 0 else xi1
    su = lambda s_: s_ if abs(ux(0) - deel) < 0.01 else breed - s_  # s to u, and back
    srij = lambda s0, s1: tuple(sorted((su(s0), su(s1))))
    h_ = TIN / 2
    tb, tl = 0.84, 3.0  # the flight: its width and its length (TRAP_MATEN)

    def vrij(doel, lo, hi, vlak, nul):
        """The place nearest to `doel` (from x = `nul`) where a wall meets the facade z = `vlak` clear of its windows."""
        bezet = [sorted((abs(u0 - nul), abs(u1 - nul))) for as_, vast, u0, u1, b0, b1, soort in OPENINGEN
                 if as_ == "z" and abs(vast - vlak) < 0.01 and x0 < (u0 + u1) / 2 < x1 and b1 > fl and b0 < fl + 2.6]
        kan = [lo + i * 0.05 for i in range(int((hi - lo) / 0.05) + 1)]
        kan = [u for u in kan if all(u < g0 - 0.1 or u > g1 + 0.1 for g0, g1 in bezet)]
        return min(kan, key=lambda u: abs(u - doel)) if kan else doel

    zstraat, ztuin = (z1, z0) if kant > 0 else (z0, z1)
    hal = vrij(1.6, 1.45, 2.4, zstraat, ux(0))
    k = vrij(3.9, 3.85, 4.3, ztuin, deel)  # the kitchen's wall, upstairs the back bedroom's
    midden = vrij(breed * 0.45, 2.3, breed - 2.3, zstraat, deel)
    dk, dv = 4.15, 3.2  # in depth: the kitchen's front wall; the front bedrooms' back wall
    bad = min(dk + h_ + 0.05 + tl + 0.9, diep - 1.4)  # the bathroom's front wall

    # The walls: ("d", depth, u0, u1, holes) along the street, ("u", u, d0, d1, holes) across it.
    # The doors: (direction, the wall's place, hole, the side it opens to, hinge at its start?).
    if SNEDE == 1:
        keuken = srij(2.2, 3.4)
        wanden = [("u", hal, 0, 3.2 + h_, [(0.75, 1.6)]), ("d", 2.0, 0, hal - h_, [(0.35, 1.1)]), ("d", 3.2, 0, hal - h_, []),
                  ("d", dk, *srij(0, k + h_), [keuken]), ("u", su(k), dk + h_, diep, [(dk + tl + 0.35, dk + tl + 1.35)])]
        deuren_ = [("u", hal, (0.75, 1.6), 1, False), ("d", 2.0, (0.35, 1.1), 1, True)]
    else:
        voor1, voor2, kamer, badk = srij(0.15, 0.95), srij(breed - 1.0, breed - 0.15), srij(k - 1.05, k - 0.2), srij(breed - 0.95, breed - 0.2)
        wanden = [("d", dv, 0, breed, [voor1, voor2]), ("u", su(midden), 0, dv - h_, []),
                  ("d", dk, *srij(0, k + h_), [kamer]), ("u", su(k), dk + h_, diep, []), ("d", bad, *srij(k + h_, breed), [badk])]
        deuren_ = [("d", dv, g, -1, g[0] < breed / 2) for g in (voor1, voor2)] + [("d", dk, kamer, 1, kamer[0] > su(k)), ("d", bad, badk, 1, badk[0] < breed / 2)]
    for as_, v_, a0, a1, gaten in wanden:
        for p0, p1 in gaten_langs(a0, a1, gaten):
            if as_ == "d":
                kist(ux(p0), ux(p1), fl, y0, dz(v_ - h_), dz(v_ + h_))
            else:
                kist(ux(v_ - h_), ux(v_ + h_), fl, y0, dz(p0), dz(p1))

    # The stairs: t along the flight (0 = its foot, to the garden), c across it, from the shared wall.
    # ta is the open side, tz the side against the kitchen's wall, tr points from ta to tz.
    tz = k + h_ + 0.02
    ta, tr = tz + tb, -1
    tx = lambda c: deel + SX * c
    tt = lambda t: dz(dk + h_ + 0.05 + t)

    def tblok(deel_, t0, t1, b0, b1, c0, c1, mat):
        blok(f"{naam}-{deel_}", tx(c0), tx(c1), b0, b1, tt(t0), tt(t1), mat)

    # The floor of the storey that was cut; the one under it stays hidden. Upstairs it has the
    # stairwell in it.
    gat = (tx(ta), tx(tz), tt(0), tt(tl)) if SNEDE == 2 else None
    if gat:
        ga, gb = sorted(gat[:2])
        gc, gd = sorted(gat[2:])
        for xa, xb, za, zb_ in ((xi0, ga, zi0, zi1), (gb, xi1, zi0, zi1), (ga, gb, zi0, gc), (ga, gb, gd, zi1)):
            if xb - xa > 1e-3 and zb_ - za > 1e-3:
                kist(xa, xb, f0, fl, za, zb_, boven="binnen")
    else:
        kist(xi0, xi1, f0, fl, zi0, zi1, boven="binnen")

    massa = mesh(f"{naam}-snedemassa", verts, faces, M["binnen"])
    namen = ("binnen", "achterwand", "snede")
    for m_ in namen[1:]:
        massa.data.materials.append(M[m_])
    for p, m_ in zip(massa.data.polygons, soorten):
        p.material_index = namen.index(m_)
    # Over the gap between two houses' walls on the shared boundary.
    for xr_ in (x0, x1):
        blok(f"{naam}-snedenaad", xr_ - 0.02, xr_ + 0.02, y0 - 0.02, y0 + 0.002 + 0.001 * nr, zi0, zi1, M["snede"])
    if nr == 0 and BUREN == 2:  # and up the far wall, between the two houses
        xr_ = x1 if SX > 0 else x0
        blok(f"{naam}-muurnaad", xr_ - 0.02, xr_ + 0.02, y0 + 0.004, y1 - 0.01, zin - SZ * 0.05, zin + SZ * 0.002, M["binnen"])
        blok(f"{naam}-snedenaad", xr_ - 0.02, xr_ + 0.02, y1 - 0.01, y1 + 0.002, sza if SZ > 0 else zi1, zi0 if SZ > 0 else szb, M["snede"])

    # 3. The finish: floors per room, one tinted wall, the stairs, and the far wall's windows and
    # doors seen from inside.
    def vloer(soort, ua, ub, da, db, op_=0.004):
        xa, xb = sorted((ux(ua), ux(ub)))
        za, zb_ = sorted((dz(da), dz(db)))
        (pu, pv), y = VLOERMAAT[soort], fl + op_
        if gat:  # never over the stairwell
            ga, gb = sorted(gat[:2])
            gc, gd = sorted(gat[2:])
            if xa < gb and xb > ga and za < gd and zb_ > gc:
                stukken = [(xa, ga, za, zb_), (gb, xb, za, zb_), (max(xa, ga), min(xb, gb), za, gc), (max(xa, ga), min(xb, gb), gd, zb_)]
                for s_ in stukken:
                    if s_[1] - s_[0] > 1e-3 and s_[3] - s_[2] > 1e-3:
                        vlak_(soort, *s_, pu, pv, y)
                return
        vlak_(soort, xa, xb, za, zb_, pu, pv, y)

    def vlak_(soort, xa, xb, za, zb_, pu, pv, y):
        mesh(f"{naam}-vloer", [V(xa, y, zb_), V(xb, y, zb_), V(xb, y, za), V(xa, y, za)], [(0, 1, 2, 3)], M[f"vloer-{soort}"],
             uvs=[(xa / pu, -zb_ / pv), (xb / pu, -zb_ / pv), (xb / pu, -za / pv), (xa / pu, -za / pv)])

    vloer("visgraat" if nr else "planken", 0, breed, 0, diep)
    if SNEDE == 1:
        vloer("tegelwarm", 0, hal, 0, 3.2, 0.007)  # hall and toilet
        vloer("tegelwarm", *srij(0, k), dk, diep, 0.007)  # kitchen
    else:
        vloer("tegelwarm", *srij(k, breed), bad, diep, 0.007)  # bathroom
    # One painted wall: in the living room the one to the kitchen, upstairs a front bedroom's.
    v_, (ua, ub), g_ = (dk, srij(0, k + h_), [keuken]) if SNEDE == 1 else (dv, srij(midden + h_, breed), [voor2])
    for p0, p1 in gaten_langs(ua, ub, g_):
        blok(f"{naam}-accent", ux(p0), ux(p1), fl, y0 - 0.005, dz(v_ - h_), dz(v_ - h_ - 0.004), M[f"accent{1 - nr if SNEDE == 1 else nr}"])

    # Skirting along every wall, and the doors: open at a right angle on their hinge.
    for as_, v_, a0, a1, gaten in wanden + [("u", -h_, 0, diep, []), ("u", breed + h_, 0, diep, [])]:
        for p0, p1 in gaten_langs(a0, a1, gaten):
            for z_ in (-1, 1):
                v0, v1 = v_ + z_ * h_, v_ + z_ * (h_ + 0.018)
                if as_ == "d":
                    blok(f"{naam}-plint", ux(p0), ux(p1), fl, fl + 0.09, dz(v0), dz(v1), M["plint"])
                elif 0 <= v1 <= breed:
                    blok(f"{naam}-plint", ux(v0), ux(v1), fl, fl + 0.09, dz(p0), dz(p1), M["plint"])

    def deurblok(deel_, as_, l0, l1, b0, b1, v0, v1, mat):
        """A block given along its wall (l) and across it (v)."""
        if as_ == "d":
            blok(f"{naam}-{deel_}", ux(l0), ux(l1), b0, b1, dz(v0), dz(v1), mat)
        else:
            blok(f"{naam}-{deel_}", ux(v0), ux(v1), b0, b1, dz(l0), dz(l1), mat)

    for as_, v_, (g0, g1), z_, begin in deuren_:
        for l_ in (g0, g1 - 0.03):
            deurblok("kozijn", as_, l_, l_ + 0.03, fl, y0 - 0.004, v_ - h_ - 0.012, v_ + h_ + 0.012, M["plint"])
        l_, lang = (g0 + 0.03 if begin else g1 - 0.07), min(0.82, g1 - g0 - 0.06)
        deurblok("deurblad", as_, l_, l_ + 0.04, fl + 0.01, y0 - 0.004, v_ + z_ * h_, v_ + z_ * (h_ + lang), M["plint"])
        for kl in (l_ - 0.03, l_ + 0.04):
            deurblok("klink", as_, kl, kl + 0.03, y0 - 0.1, y0 - 0.07, v_ + z_ * (h_ + lang - 0.2), v_ + z_ * (h_ + lang - 0.06), M["leuning"])

    # The staircase of the live house (IsoHouse3D echteTrap): 13 loose treads with a nose, thin
    # risers, a string on both sides and a sloping handrail, all the way to the next floor.
    def trap(basis, leuning):
        n, bd = 13, 0.05
        voor_ = set(bpy.data.objects)
        mt, mz = (M["trede"], M["trapzij"]) if leuning else (M["gat-trede"], M["gat-trapzij"])
        aan, op = tl / n, FH / n
        for i in range(n):
            top = basis + op * (i + 1)
            tblok("trede", aan * i - 0.025, aan * (i + 1), top - 0.035, top, ta + tr * bd, tz - tr * bd, mt)
            tblok("trapzij", aan * i, aan * i + 0.018, top - op, top - 0.035, ta + tr * bd, tz - tr * bd, mz)

        def schuin(deel_, onder, boven, d0, d1, mat):
            vs = [V(tx(d_), basis + t_ / tl * FH + h__, tt(t_)) for d_ in (d0, d1) for t_, h__ in ((0, onder), (tl, onder), (tl, boven), (0, boven))]
            o = mesh(f"{naam}-{deel_}", vs, [(0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)], mat)
            o.data.validate()

        schuin("trapboom", -0.24, 0.06, ta, ta + tr * bd, mz)
        schuin("trapboom", -0.24, 0.06, tz - tr * bd, tz, mz)
        if leuning:
            schuin("leuning", 0.9, 0.95, ta + tr * 0.005, ta + tr * 0.045, M["leuning"])
            for i in range(0, n, 2):
                t_ = aan * (i + 0.5)
                tblok("leuning", t_ - 0.015, t_ + 0.015, basis + op * (i + 1), basis + t_ / tl * FH + 0.9, ta + tr * 0.01, ta + tr * 0.04, M["leuning"])

        # No shadow, like the live one (ZONDER_SCHADUW): its treads drew a grid on the floor.
        for o in set(bpy.data.objects) - voor_:
            o.visible_shadow = False

    if SNEDE == 1:
        trap(fl, True)
    else:
        trap(fl - FH, False)
        # The stairwell's own walls and bottom, so it is a stair going down and not a black hole.
        o_ = fl - FH
        tblok("trapgat", -0.02, tl + 0.02, o_ - 0.02, o_, ta - tr * 0.02, tz + tr * 0.02, M["gat-wand"])
        tblok("trapgat", -0.02, tl + 0.02, o_, f0, tz, tz + tr * 0.02, M["gat-wand"])
        tblok("trapgat", -0.02, tl + 0.02, o_, f0, ta - tr * 0.02, ta, M["gat-wand"])
        for t_ in (-0.02, tl):
            tblok("trapgat", t_, t_ + 0.02, o_, f0, ta, tz, M["gat-wand"])
        # The balustrade along the walkway and at the low end; the high end is where you arrive.
        tblok("leuning", 0, tl, fl + 0.86, fl + 0.92, ta - tr * 0.05, ta, M["leuning"])
        for i in range(7):
            t_ = min(tl * i / 6, tl - 0.04)
            tblok("leuning", t_, t_ + 0.04, fl, fl + 0.86, ta - tr * 0.05, ta, M["leuning"])
        tblok("leuning", 0, 0.05, fl + 0.86, fl + 0.92, ta, tz, M["leuning"])
        for d_ in (ta + tr * 0.27, ta + tr * 0.55, tz - tr * 0.06):
            tblok("leuning", 0, 0.04, fl, fl + 0.86, d_, d_ + 0.04, M["leuning"])

    zb = lambda d: zin + SZ * d
    gaten = 0
    for as_, vast, u0, u1, b0, b1, soort in OPENINGEN:
        if as_ != "z" or abs(vast - zver) > 0.01 or not (x0 < (u0 + u1) / 2 < x1) or not (fl - 0.05 <= b0 < y1):
            continue
        gaten += 1
        b0, k_ = max(b0, fl + 0.005), 0.07
        blok("binnenglas", u0 + k_, u1 - k_, b0 + k_, b1 - k_, zb(0.0), zb(0.012), M["deur" if soort == "deur" else "glas"])
        latten = [(u0, u0 + k_, b0, b1), (u1 - k_, u1, b0, b1), (u0 + k_, u1 - k_, b0, b0 + k_), (u0 + k_, u1 - k_, b1 - k_, b1)]
        if soort == "raam" and u1 - u0 > 1.1:
            um = (u0 + u1) / 2
            latten.append((um - 0.035, um + 0.035, b0 + k_, b1 - k_))
        for a0, a1, c0, c1 in latten:
            blok("binnenkader", a0, a1, c0, c1, zb(0.0), zb(0.035), M["kader"])
    # The front door seen from the hall: the leaf, cut like the walls.
    for xa, xb in deuren:
        zd = (z1 if kant > 0 else z0) - kant * 0.03
        blok(f"{naam}-binnendeur", xa + 0.06, xb - 0.06, fl, y0, zd, zd - kant * 0.04, M["deur"])
    print("snede", SNEDE, naam, "vanaf", round(y0, 2), "m:", n, "objecten gesneden,", len(weg), "weg,", gaten, "openingen in de verre muur")
    open_verdieping(x0, x1, z0, z1, naam)


KIJK3 = Vector((SX, 1, SZ)).normalized()  # three.js


def open_verdieping(x0, x1, z0, z1, naam):
    """The check Brent asked for: does anything of the cut neighbour stand in front of the opened
    storey of the live house, seen along KIJK3? The room is seen through its open top, over
    its walls cut at yf + HC (maten.ts). From a grid of points on that opening a ray runs to the
    camera; prints the share of them the neighbour's house (skin and solids) stops."""
    from mathutils.bvhtree import BVHTree
    yf = (SNEDE - 1) * FH + 0.3
    dg = bpy.context.evaluated_depsgraph_get()
    vs, fs, bron = [], [], []
    for o in col_achter.objects:
        if o.type != "MESH" or o.hide_render:
            continue
        pts = [o.matrix_world @ Vector(c) for c in o.bound_box]
        cx = sum(p.x for p in pts) / 8
        cz = -sum(p.y for p in pts) / 8
        if not (x0 - 0.05 <= cx <= x1 + 0.05 and z0 - 0.7 <= cz <= z1 + 0.7):
            continue
        if o.name.startswith("huis") and not o.name.startswith(f"{naam}-"):
            continue
        ev = o.evaluated_get(dg)
        m_ = ev.to_mesh()
        base = len(vs)
        bron += [o.name] * len(m_.polygons)
        vs += [o.matrix_world @ v.co for v in m_.vertices]
        fs += [[base + i for i in p.vertices] for p in m_.polygons]
        ev.to_mesh_clear()
    bvh = BVHTree.FromPolygons(vs, fs)
    naar = V(*KIJK3).normalized()
    n = raak = 0
    rij, treffer = [], {}
    for i in range(40):
        for j in range(50):
            x, z = W * (i + 0.5) / 40, L * (j + 0.5) / 50
            hit, _, fi, _ = bvh.ray_cast(V(x, yf + 1.1, z), naar, 60)
            n += 1
            if hit is not None:
                treffer[bron[fi]] = treffer.get(bron[fi], 0) + 1
                raak += 1
                rij.append(x)
    strook = (W - min(rij) if SX > 0 else max(rij)) if rij else 0.0
    if treffer:
        print("iso-test: in de weg:", sorted(treffer.items(), key=lambda kv: -kv[1])[:8])
    print(f"iso-test: {raak} van {n} punten van de open bovenkant ({100 * raak / n:.1f} %) achter de buur; {naam}; strook tot {strook:.2f} m van de gemene muur")

if SNEDE:
    doorsnijden()

sorteer_voor()

os.makedirs(OUT, exist_ok=True)
if os.environ.get("NORENDER"):
    print("objecten:", len(bpy.data.objects), "voor:", sorted({o.name.split(".")[0] for o in col_voor.objects}))
    raise SystemExit

# Laag 1: alles.
sc.render.filepath = f"{OUT}/{NAAM}-achter.png"
bpy.ops.render.render(write_still=True)

# Laag 2: enkel wat vóór de woning staat; de rest is holdout (doorzichtig, maar
# blijft schaduw werpen en licht weerkaatsen).
# Holdout op de collectie: per object (is_holdout) pakte Blender 5 enkel het eerste vlak.
bpy.context.view_layer.layer_collection.children["achter"].holdout = True
sc.render.filepath = f"{OUT}/{NAAM}-voor.png"
bpy.ops.render.render(write_still=True)
print("KLAAR", NAAM)

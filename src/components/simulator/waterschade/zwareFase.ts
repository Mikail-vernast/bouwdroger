import { useCallback, useEffect, useRef } from "react";
import { useThree } from "@react-three/fiber";

/*
  The heavy part of a cause (rain, smoke and flames, a rising flood) draws at most one device
  pixel per CSS pixel, redraws the shadow map only while the house moves, and steps down to
  0.75 once on a slow device. When that part is over (t >= eind) the pixels and the shadows go
  back to normal (review 01-12-2026). Before, that only happened when the cause unmounted, so the
  rest of the form and the drying film stayed blurry on a retina screen, and the dryers and the
  vacuum came in under a frozen shadow map, without their own shadow.

  Was copied into the flood, the roof and the fire; one hook now.
*/

/**
 * Call the returned step once per frame with the cause's clock (s), `performance.now()` and how
 * far the house is open (0..1). It returns true the one frame the device turns out too slow:
 * the caller thins its particles then.
 */
export function useZwareFase(eind: number) {
  const gl = useThree((st) => st.gl);
  const setDpr = useThree((st) => st.setDpr);
  const dpr = useThree((st) => st.viewport.dpr);
  const voor = useRef(dpr);
  const st = useRef({ vorige: 0, ms: 16, traag: false, klaar: false, beweegt: false, stil: 0 });

  useEffect(() => {
    const v = voor.current;
    if (v > 1) setDpr(1);
    return () => { setDpr(v); gl.shadowMap.autoUpdate = true; gl.shadowMap.needsUpdate = true; };
  }, [setDpr, gl]);

  return useCallback((t: number, nu: number, open: number): boolean => {
    const s = st.current;
    if (t >= eind) {
      if (!s.klaar) {
        s.klaar = true;
        setDpr(voor.current);
        gl.shadowMap.autoUpdate = true;
        gl.shadowMap.needsUpdate = true;
      }
      return false;
    }
    // Shadows only while the house moves (opening); otherwise the last shadow map stands. When
    // it comes to rest, a few more updates: without them the shadow of the storeys that were
    // just lifted away stayed on the ground, a big dark band over the neighbour.
    const beweegt = open > 0.001 && open < 0.999;
    gl.shadowMap.autoUpdate = false;
    if (beweegt || beweegt !== s.beweegt || s.stil < 3) gl.shadowMap.needsUpdate = true;
    s.stil = beweegt ? 0 : s.stil + 1;
    s.beweegt = beweegt;
    // Too slow (under ~30 fps for a while, not counting the first moments while things load).
    // Once, so it never flips back and forth.
    if (s.vorige) s.ms += (Math.min(nu - s.vorige, 100) - s.ms) * 0.05;
    s.vorige = nu;
    if (!s.traag && t > 1.5 && s.ms > 33) {
      s.traag = true;
      setDpr(0.75);
      return true;
    }
    return false;
  }, [eind, gl, setDpr]);
}

import { useEffect, useState } from 'react';

/** Tilt 3D solo con ratón real y sin prefers-reduced-motion. */
export function useCanTilt() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    setOk(matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);
  return ok;
}

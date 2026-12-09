import type { CSSProperties } from "react";

/** Image de fond passée par variable CSS (les URL restent hors des attributs style bruts). */
export function bgStyle(variable: "--card-img" | "--hero-img", url: string | null | undefined): CSSProperties | undefined {
  return url ? ({ [variable]: `url('${url}')` } as CSSProperties) : undefined;
}

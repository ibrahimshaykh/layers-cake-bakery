import type { CSSProperties } from "react";

// The Layers wordmark (with the stacked-layers "E"), from layers.pk.
const LOGO_SRC = "/brand/layers-logo.png";
const ASPECT = "391 / 61";

/**
 * The logo used as a mask, not an <img>: whatever fills this element shows
 * through the letter shapes. By default that's the current text colour, so
 * the logo follows the nav's blend mode and the footer's cream. The loader
 * passes a moving gradient instead, to sweep a shine across it.
 */
export default function LayersLogo({
  className,
  style,
  label = "Layers",
}: {
  className?: string;
  style?: CSSProperties;
  label?: string;
}) {
  return (
    <span
      role="img"
      aria-label={label}
      className={`block bg-current ${className ?? ""}`}
      style={{
        aspectRatio: ASPECT,
        WebkitMaskImage: `url(${LOGO_SRC})`,
        maskImage: `url(${LOGO_SRC})`,
        WebkitMaskSize: "contain",
        maskSize: "contain",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
        ...style,
      }}
    />
  );
}

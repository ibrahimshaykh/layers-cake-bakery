import type { CSSProperties } from "react";

// The Layers wordmark (with the stacked-layers "E"), from layers.pk.
// layers.pk only publishes it as a 391x61 PNG, which blurs when the loader
// draws it ~540px wide, so this is a vector trace of that PNG: sharp at any
// size, with the same stroke weight (ink coverage within 3% of the original).
const LOGO_SRC = "/brand/layers-logo.svg";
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

import { createElement } from "react";

const num = (v, d) => {
  const x = Number(v);
  return Number.isFinite(x) ? x : d;
};

/**
 * Turns the hero photo settings (zoom, position, brightness, blur …) into
 * inline styles. `get(name)` returns the saved value for that setting.
 */
export function heroPhotoStyle(get, id) {
  const zoom = num(get("zoom"), 100) / 100;
  const x = num(get("posX"), 0);
  const y = num(get("posY"), 0);
  const rot = num(get("rotate"), 0);
  const flip = get("flip") === "yes" ? -1 : 1;
  const bright = num(get("bright"), 100);
  const contrast = num(get("contrast"), 100);
  const sat = num(get("sat"), 100);
  const warm = num(get("warm"), 0);
  const hue = num(get("hue"), 0);
  const gray = num(get("gray"), 0);
  const sharp = num(get("sharp"), 0);
  const blur = num(get("blur"), 0);
  const opacity = num(get("opacity"), 100);
  const fade = num(get("fade"), 28);

  const f = [];
  if (sharp > 0) f.push(`url(#hf-${id})`);
  if (bright !== 100) f.push(`brightness(${bright}%)`);
  if (contrast !== 100) f.push(`contrast(${contrast}%)`);
  if (sat !== 100) f.push(`saturate(${sat}%)`);
  if (warm > 0) f.push(`sepia(${warm}%)`);
  if (hue !== 0) f.push(`hue-rotate(${hue}deg)`);
  if (gray > 0) f.push(`grayscale(${gray}%)`);
  if (blur > 0) f.push(`blur(${blur}px)`);

  const img = {
    transform: `translate(${x}%, ${y}%) rotate(${rot}deg) scale(${zoom * flip}, ${zoom})`,
    transformOrigin: "center center",
    opacity: opacity / 100,
  };
  if (f.length) img.filter = f.join(" ");
  return { img, wrap: { "--fade": `${fade}%` }, sharp };
}

/** Hidden SVG that provides the “sharpness” filter. */
export function HeroFilter({ id, amount }) {
  if (!(amount > 0)) return null;
  const a = (amount / 100) * 1.4;
  const k = `0 ${-a} 0 ${-a} ${1 + 4 * a} ${-a} 0 ${-a} 0`;
  return createElement(
    "svg",
    { width: 0, height: 0, style: { position: "absolute" }, "aria-hidden": true },
    createElement("filter", { id: `hf-${id}`, colorInterpolationFilters: "sRGB" }, createElement("feConvolveMatrix", { order: 3, kernelMatrix: k, preserveAlpha: "true" }))
  );
}

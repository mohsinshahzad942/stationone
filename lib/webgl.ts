/** Client-only checks used before loading a WebGL scene. */
export function canUseWebGL() {
  try {
    const c = document.createElement("canvas");
    const gl = window.WebGL2RenderingContext ? c.getContext("webgl2") : null;
    if (!gl) return false;
    // CPU-only renderers (no GPU) would make the page sluggish: keep the poster there.
    // Append ?3d=force to the URL to override, e.g. for screenshots in headless browsers.
    if (new URLSearchParams(location.search).get("3d") === "force") return true;
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = String(info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer);
  } catch {
    return false;
  }
}

/** "lite" on phones, low-memory devices and for reduced motion; null when 3D should not load at all. */
export function sceneMode(): "full" | "lite" | null {
  const nav = navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string }; deviceMemory?: number };
  const saveData = nav.connection?.saveData || /2g/.test(nav.connection?.effectiveType || "");
  if (saveData || !canUseWebGL()) return null;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const small = window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;
  const weak = (nav.deviceMemory && nav.deviceMemory < 4) || (navigator.hardwareConcurrency || 8) < 4;
  return small || weak || reduced ? "lite" : "full";
}

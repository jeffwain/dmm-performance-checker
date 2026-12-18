/**
 * Fixture: pretends to be Foundry core. It lives under /client/, which is one of the paths the
 * probe treats as core.
 */
export function drawCanvas(ticker) {
  ticker.add(function coreApplyRenderFlags() {});
}

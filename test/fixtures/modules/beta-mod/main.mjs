/** Fixture: a second module, used to prove attribution separates correctly. */
export function register() {
  Hooks.on("innerHook", () => {
    let x = 0;
    for (let i = 0; i < 40000; i++) x += Math.sqrt(i);
    return x;
  });
}

export function scheduleTimeout(fn, delay) {
  return setTimeout(fn, delay);
}

/**
 * A pure pass-through error-catching wrapper — structurally identical to the one libWrapper
 * itself registers on Application.prototype._render. Its own cost is nil; everything it
 * "costs" belongs to the function it wraps.
 */
export function registerPassThroughWrapper(pkgId) {
  libWrapper.register(pkgId, "Application.prototype._render", function (wrapped, ...args) {
    return wrapped(...args);
  }, "WRAPPER");
}

/** A wrapper that genuinely does work of its own before calling through. */
export function registerBusyWrapper(pkgId, iterations) {
  libWrapper.register(pkgId, "Application.prototype._render", function (wrapped, ...args) {
    let x = 0;
    for (let i = 0; i < iterations; i++) x += Math.sqrt(i);
    globalThis.__sink = x;
    return wrapped(...args);
  }, "WRAPPER");
}

/** A working WRAPPER on any target, registered through whatever libWrapper is current. */
export function registerWrapperOn(pkgId, target, iterations) {
  return libWrapper.register(pkgId, target, function (wrapped, ...args) {
    let x = 0;
    for (let i = 0; i < iterations; i++) x += Math.sqrt(i);
    globalThis.__sink = x;
    return wrapped(...args);
  }, "WRAPPER");
}

/** One frame of a render loop: the rAF callback drives a ticker, the way PIXI's does. */
export function rafFrame(ticker) {
  return new Promise((resolve) => {
    requestAnimationFrame(function betaFrame() { ticker.tick(1); resolve(); });
  });
}

/** Attach listeners to a throwaway element, the way an application does on render. */
export function attachSheetListeners(makeEl, count) {
  const els = [];
  for (let i = 0; i < count; i++) {
    const el = makeEl();
    el.addEventListener("click", () => {});
    els.push(el);
  }
  return els;
}

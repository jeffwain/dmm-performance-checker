/**
 * Fixture: stands in for libWrapper's dispatch code. In Foundry every wrapped method runs
 * through frames in /modules/lib-wrapper/lib-wrapper.js, so those frames sit on the stack
 * between core's original method and whoever called it.
 */
export function dispatch(fn, ...args) {
  return fn(...args);
}

/** libWrapper's own code scheduling work, which really is libWrapper's. */
export function ownInterval(delay) {
  return setInterval(() => {}, delay);
}

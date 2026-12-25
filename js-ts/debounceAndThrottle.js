export function debounce(func, delay = 300) {
  let timerId;

  return function (...args) {
    clearTimeout(timerId);

    timerId = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}

export function throttle(fn, delay = 300) {
  let isThrottled = false;

  return function (...args) {
    if (isThrottled) return;

    fn.apply(this, args);
    isThrottled = true;

    setTimeout(() => {
      isThrottled = false;
    }, delay);
  };
}

/* 
    The problem. a function is triggered more often than we ant it to run causing wasted work or requests.

    The solutions.
    Debounce: wait until calls stop for 'delay' ms, then run the latest call.
        - Each new call resets the timer.
        - Use when only the final value matter, ie search input, autosave. 
    Throttle: run immediately, then ignore calls until 'delay' ms have passed.
        - Use when you want regular updates during activity, scroll, mousemove.
        
    Continuous calls: debounce never fires until they stop; throttle keeps firing.
*/

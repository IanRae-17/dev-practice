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
    The problem. Fetch request is triggering too often, could be malicious or an active event listener / state change.

    The solutions.
        - Debounce: Delays execution until a specified time has passed since the function call.
        - Throttle: Reject requests until a specified time has passed. 
*/

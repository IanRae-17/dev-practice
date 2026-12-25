import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { debounce, throttle } from "./debounceAndThrottle";

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

describe("debounce", () => {
  it("executes only once after the delay has elapsed since the last call", () => {
    const fn = vi.fn();
    const debounceFn = debounce(fn, 300);

    debounceFn("a");
    vi.advanceTimersByTime(150);
    debounceFn("b");
    vi.advanceTimersByTime(150);
    debounceFn("c");

    // Total elapsed: 300ms, but only 150ms since last call ('c')
    expect(fn).not.toHaveBeenCalled();

    vi.advanceTimersByTime(299);
    expect(fn).not.toHaveBeenCalled();

    // Advance remaining 150ms
    vi.advanceTimersByTime(1);
    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenCalledWith("c");
  });
});

describe("throttle", () => {
  it("executes at most once per interval", () => {
    const fn = vi.fn();
    const throttledFn = throttle(fn, 200);

    // First call fires immediately
    throttledFn("first");
    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenCalledWith("first");

    // Subsequent calls within the 200ms window are ignored
    vi.advanceTimersByTime(100);
    throttledFn("ignored");
    expect(fn).toHaveBeenCalledTimes(1);

    // Advance past the 200ms cooldown
    vi.advanceTimersByTime(100);
    throttledFn("second");
    expect(fn).toHaveBeenCalledTimes(2);
    expect(fn).toHaveBeenCalledWith("second");
  });
});

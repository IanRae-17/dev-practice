import { describe, expect, test } from "vitest";
import { productExceptSelf } from "./0238-product-of-array-except-self";

describe("product of an array except self", () => {
  test.each([
    { nums: [1, 2, 3, 4], expected: [24, 12, 8, 6] }, // LeetCode example 1
    { nums: [-1, 1, 0, -3, 3], expected: [0, 0, 9, 0, 0] }, // LeetCode example 2, one zero
    { nums: [0, 4, 0], expected: [0, 0, 0] }, // two zeros
    { nums: [2, 3], expected: [3, 2] }, // minimum length
    { nums: [0, 5], expected: [5, 0] }, // minimum length with a zero
    { nums: [-2, -3, -4], expected: [12, 8, 6] }, // all negative
    { nums: [-1, 2, 3], expected: [6, -3, -2] }, // mixed signs
    { nums: [5, 2, 5], expected: [10, 25, 10] }, // duplicates
    { nums: [1, 1, 1], expected: [1, 1, 1] }, // all ones
  ])("finds product of $nums except value in slot", ({ nums, expected }) => {
    expect(productExceptSelf(nums).map((n) => n + 0)).toEqual(expected);
  });
});

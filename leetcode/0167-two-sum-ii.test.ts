import { describe, expect, test } from "vitest";
import { twoSum } from "./0167-two-sum-ii";

describe("find the index of the two numbers that add up to the target", () => {
  test.each([
    { numbers: [2, 7, 11, 15], target: 9, expected: [1, 2] }, // LeetCode example 1
    { numbers: [2, 3, 4], target: 6, expected: [1, 3] }, // LeetCode example 2, 3 + 3 would reuse an element
    { numbers: [-1, 0], target: -1, expected: [1, 2] }, // LeetCode example 3, minimum length
    { numbers: [3, 3], target: 6, expected: [1, 2] }, // duplicates, minimum length
    { numbers: [1, 2, 3, 4, 4, 9, 56, 90], target: 8, expected: [4, 5] }, // duplicates in the middle
    { numbers: [-5, -3, 0, 2, 8], target: -8, expected: [1, 2] }, // both negative
    { numbers: [-10, -4, 1, 6, 10], target: 0, expected: [1, 5] }, // mixed signs, target zero
    { numbers: [0, 0, 3, 4], target: 0, expected: [1, 2] }, // zeros
    { numbers: [1, 3, 5, 8, 20], target: 13, expected: [3, 4] }, // both pointers have to move
    { numbers: [1, 2, 5, 9, 14], target: 23, expected: [4, 5] }, // answer at the far right
  ])(
    "returns indices $expected of array $numbers for sum of $target",
    ({ numbers, target, expected }) => {
      expect(twoSum(numbers, target)).toEqual(expected);
    },
  );
});

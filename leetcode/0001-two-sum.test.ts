import { describe, expect, test } from "vitest";
import { twoSum } from "./0001-two-sum";

const sorted = (arr: number[]) => [...arr].sort((a, b) => a - b);

describe("two sum", () => {
  test.each([
    { nums: [2, 7, 11, 15], target: 9, expected: [0, 1] },
    { nums: [3, 2, 4], target: 6, expected: [1, 2] },
    { nums: [3, 3], target: 6, expected: [0, 1] },
    { nums: [-3, 4, 3, 90], target: 0, expected: [0, 2] },
  ])(
    "finds indices for $nums with target $target",
    ({ nums, target, expected }) => {
      expect(sorted(twoSum(nums, target))).toEqual(expected);
    },
  );

  test("returns an empty array when no pair sums to target", () => {
    expect(twoSum([1, 2, 3], 100)).toEqual([]);
  });
});

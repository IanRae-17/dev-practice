import { describe, expect, test } from "vitest";
import { topKFrequent } from "./0347-top-k-frequent-elements";

const sorted = (arr: number[]) => [...arr].sort((a, b) => a - b);

describe("top k frequent elements", () => {
  test.each([
    { nums: [1, 1, 1, 2, 2, 3], k: 2, expected: [1, 2] },
    { nums: [1], k: 1, expected: [1] },
    { nums: [1, 2, 1, 2, 1, 2, 3, 1, 3, 2], k: 2, expected: [1, 2] },
    { nums: [9, 9, 9, 9], k: 1, expected: [9] },
    { nums: [3, 1, 1, 2, 2, 2], k: 2, expected: [1, 2] },
    { nums: [-1, -1, -2, -2, -2, 3], k: 2, expected: [-2, -1] },
    { nums: [5, 3, 5, 7], k: 3, expected: [3, 5, 7] },
    { nums: [0, 0, 1], k: 1, expected: [0] },
  ])("finds $k most frequent numbers in $nums", ({ nums, k, expected }) => {
    expect(sorted(topKFrequent(nums, k))).toEqual(expected);
  });
});

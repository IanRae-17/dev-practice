/**
 * LeetCode #228: Summary Ranges (Easy)
 * https://leetcode.com/problems/summary-ranges/
 *
 * Given a sorted array of unique integers `nums`, return the smallest list of
 * ranges that covers every number in the array exactly.
 *
 * Each range [a, b] is written as:
 *   "a->b"  if a !== b
 *   "a"     if a === b
 *
 * Examples:
 *   nums = [0, 1, 2, 4, 5, 7]     ->  ["0->2", "4->5", "7"]
 *   nums = [0, 2, 3, 4, 6, 8, 9]  ->  ["0", "2->4", "6", "8->9"]
 *
 * Constraints:
 *   0 <= nums.length <= 20
 *   -2^31 <= nums[i] <= 2^31 - 1
 *   All values are unique and sorted in ascending order.
 *
 *
 * Loop throught the array once.
 * Time:  O(n)
 * Space: O(n)
 */

function formatRange(start: number, end: number): string {
  if (start === end) return `${start}`;
  return `${start}->${end}`;
}

export function summaryRanges(nums: number[]): string[] {
  const ranges: string[] = [];
  let start = nums[0];

  if (nums.length === 0) return [];

  for (let i = 1; i < nums.length; i++) {
    if (nums[i] !== nums[i - 1] + 1) {
      ranges.push(formatRange(start, nums[i - 1]));

      start = nums[i];
    }
  }

  ranges.push(formatRange(start, nums[nums.length - 1]));

  return ranges;
}

// Quick checks. Run with: bun leetcode/0228-summary-ranges.ts
const cases: [number[], string[]][] = [
  [
    [0, 1, 2, 4, 5, 7],
    ["0->2", "4->5", "7"],
  ],
  [
    [0, 2, 3, 4, 6, 8, 9],
    ["0", "2->4", "6", "8->9"],
  ],
  [[1, 2, 3], ["1->3"]],
  [
    [-3, -2, 0, 1],
    ["-3->-2", "0->1"],
  ],
  [[5], ["5"]],
  [[], []],
];

for (const [nums, expected] of cases) {
  const result = summaryRanges(nums);
  const pass = JSON.stringify(result) === JSON.stringify(expected);
  console.log(
    `${pass ? "PASS" : "FAIL"}  summaryRanges([${nums}]) -> ${JSON.stringify(result)}  expected ${JSON.stringify(expected)}`,
  );
}

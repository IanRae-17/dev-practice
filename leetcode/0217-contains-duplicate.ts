/**
 * LeetCode #217: Contains Duplicate (Easy)
 * https://leetcode.com/problems/contains-duplicate/
 *
 * Given an integer array `nums`, return true if any value appears at least
 * twice in the array, and false if every element is distinct.
 *
 * Examples:
 *   nums = [1, 2, 3, 1]                    ->  true
 *   nums = [1, 2, 3, 4]                    ->  false
 *   nums = [1, 1, 1, 3, 3, 4, 3, 2, 4, 2]  ->  true
 *
 * Constraints:
 *   1 <= nums.length <= 10^5
 *   -10^9 <= nums[i] <= 10^9
 *
 * Follow-up: can you solve it in O(1) extra space? What does that cost you in time?
 * To not use a data strucure with O(1) lookup we would want to sort the array with a time complexity of O(n log n)
 * & then do a pass to verify no dupes by checking neighbors which is + O(n), so O(n log n)
 *
 * Approach: Add seen numbers in a set, allowing for O(1) lookup through the loop, return true as soon as a number is already in the set. Wawit
 * Time:  O(n)
 * Space: O(n)
 */

export function containsDuplicate(nums: number[]): boolean {
  const numTracker = new Set<number>();

  for (const num of nums) {
    if (numTracker.has(num)) return true;

    numTracker.add(num);
  }
  return false;
}

// Quick checks. Run with: bun leetcode/0217-contains-duplicate.ts
const cases: [number[], boolean][] = [
  [[1, 2, 3, 1], true],
  [[1, 2, 3, 4], false],
  [[1, 1, 1, 3, 3, 4, 3, 2, 4, 2], true],
  [[7], false],
  [[-1, -1], true],
  [[0, -0], true],
  [[1000000000, -1000000000], false],
];

for (const [nums, expected] of cases) {
  const result = containsDuplicate(nums);
  const pass = result === expected;
  console.log(
    `${pass ? "PASS" : "FAIL"}  containsDuplicate([${nums}]) -> ${result}  expected ${expected}`,
  );
}

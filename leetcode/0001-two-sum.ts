/**
 * LeetCode #1: Two Sum (Easy)
 * https://leetcode.com/problems/two-sum/
 *
 * Given an array of integers `nums` and an integer `target`, return the indices
 * of the two numbers that add up to `target`.
 *
 * - Exactly one valid answer exists.
 * - You can't use the same element twice.
 * - The indices can be returned in any order.
 *
 * Examples:
 *   nums = [2, 7, 11, 15], target = 9  ->  [0, 1]   (2 + 7 = 9)
 *   nums = [3, 2, 4],      target = 6  ->  [1, 2]   (2 + 4 = 6)
 *   nums = [3, 3],         target = 6  ->  [0, 1]
 *
 * Constraints:
 *   2 <= nums.length <= 10^4
 *   -10^9 <= nums[i], target <= 10^9
 *
 * Follow-up: can you do better than O(n^2) time?
 *
 * Approach: My approach was do get the difference a number would be looking for and have a way to check if its in the array.
 * I knew looping through for each value would be the O(n^2) complexity so we needed a way for O(1) lookup throughout the single loop ie hash map.
 *
 * Loop through the array max n times, with O(1) lookup of the hash. O(n) * O(1)
 * Looping through each the array for each n would mean O(n^2).
 * Worst case you store n values so space is O(n).
 * Time:  O(n)
 * Space: O(n)
 */

export function twoSum(nums: number[], target: number): number[] {
  // your solution here
  const visitedNumbers = new Map<number, number>();

  for (let i = 0; i < nums.length; i++) {
    let num: number = nums[i];

    let difference: number = target - num;

    const differenceIdx = visitedNumbers.get(difference);

    if (differenceIdx !== undefined) {
      return [i, differenceIdx];
    } else {
      visitedNumbers.set(num, i);
    }

    /*
    Could instead do
    if(visitedNumbers.has(difference)) {
      return [visitedNumbers.get(difference)!, i]; // But this is considered bad practice because it ignores errors which could become an issue in the future
    }
    
    */
  }
  return [];
}

// Quick checks. Run with: bun leetcode/0001-two-sum.ts
// (Task 1.5 replaces these with real Vitest tests.)
const cases: [number[], number, number[]][] = [
  [[2, 7, 11, 15], 9, [0, 1]],
  [[3, 2, 4], 6, [1, 2]],
  [[3, 3], 6, [0, 1]],
];

for (const [nums, target, expected] of cases) {
  const result = twoSum(nums, target).sort((a, b) => a - b);
  const pass = JSON.stringify(result) === JSON.stringify(expected);
  console.log(
    `${pass ? "PASS" : "FAIL"}  twoSum([${nums}], ${target}) -> [${result}]  expected [${expected}]`,
  );
}

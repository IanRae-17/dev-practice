/**
 * LeetCode #167: Two Sum II - Input Array Is Sorted (Medium)
 * https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/
 *
 * Given a 1-indexed array of integers `numbers` that is already sorted in
 * non-decreasing order, find two numbers that add up to `target`. Return their
 * indices as `[index1, index2]`, where 1 <= index1 < index2 <= numbers.length.
 *
 * There is exactly one solution, and you may not use the same element twice.
 * Your solution must use only constant extra space.
 *
 * Examples:
 *   numbers = [2, 7, 11, 15], target = 9   ->  [1, 2]
 *   numbers = [2, 3, 4],      target = 6   ->  [1, 3]
 *   numbers = [-1, 0],        target = -1  ->  [1, 2]
 *
 * Constraints:
 *   2 <= numbers.length <= 3 * 10^4
 *   -1000 <= numbers[i] <= 1000
 *   numbers is sorted in non-decreasing order.
 *   -1000 <= target <= 1000
 *
 * Hint (only if stuck): look at the sum of the smallest and largest numbers.
 * If it's too big, which of the two can you rule out for good?
 *
 * Approach: The array is already sorted so you can check the edges of the array
 * against the target. If the check is too large you can lessen the value by
 * stepping the right pointer & vice versa raise the value by stepping the left.
 * Time:  O(n) loop at most length of nums as left and right pointers meeting ends the loop.
 * Space: O(1)
 */

export function twoSum(numbers: number[], target: number): number[] {
  let left = 0;
  let right = numbers.length - 1;

  while (left < right) {
    if (numbers[left] + numbers[right] === target) {
      return [left + 1, right + 1];
    } else if (numbers[left] + numbers[right] > target) {
      right--;
    } else {
      left++;
    }
  }

  return [];
}

/**
 * LeetCode #238: Product of Array Except Self (Medium)
 * https://leetcode.com/problems/product-of-array-except-self/
 *
 * Given an integer array `nums`, return an array `answer` such that `answer[i]`
 * is equal to the product of all the elements of `nums` except `nums[i]`.
 *
 * You must write an algorithm that runs in O(n) time and without using the
 * division operation.
 *
 * Examples:
 *   nums = [1, 2, 3, 4]       ->  [24, 12, 8, 6]
 *   nums = [-1, 1, 0, -3, 3]  ->  [0, 0, 9, 0, 0]
 *
 * Constraints:
 *   2 <= nums.length <= 10^5
 *   -30 <= nums[i] <= 30
 *   The product of any prefix or suffix of nums fits in a 32-bit integer.
 *
 * Follow-up: can you solve it in O(1) extra space? (The output array does not
 * count as extra space.)
 *
 * Hint (only if stuck): everything except nums[i] is just what's to its left
 * and what's to its right. Can you know each of those without recomputing it
 * for every i?
 *
 * Approach: At any give point we need to access the product of the values to its left & to its right.
 * To do this we will traverse the nums array from the front & the back and multiply the values at each position in the result array.
 * Time:  O(n), two for loops.
 * Space: O(1) result array is the only used space.
 */

export function productExceptSelf(nums: number[]): number[] {
  const resultArray = Array<number>(nums.length).fill(1);

  let prefix = 1; // We use 1 because it has no affect on the result of multiplication

  for (let i = 0; i < nums.length; i++) {
    resultArray[i] = prefix;
    prefix *= nums[i]; // Prepare prefix for the next slot
  }

  let postFix = 1;

  for (let i = nums.length - 1; i >= 0; i--) {
    resultArray[i] *= postFix;
    postFix *= nums[i];
  }

  return resultArray;
}

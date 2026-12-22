/**
 * LeetCode #347: Top K Frequent Elements (Medium)
 * https://leetcode.com/problems/top-k-frequent-elements/
 *
 * Given an integer array `nums` and an integer `k`, return the `k` most
 * frequent elements. You may return the answer in any order.
 *
 * Examples:
 *   nums = [1, 1, 1, 2, 2, 3], k = 2  ->  [1, 2]
 *   nums = [1], k = 1                 ->  [1]
 *   nums = [1, 2, 1, 2, 1, 2, 3, 1, 3, 2], k = 2  ->  [1, 2]
 *
 * Constraints:
 *   1 <= nums.length <= 10^5
 *   -10^4 <= nums[i] <= 10^4
 *   k is in the range [1, number of unique elements in nums]
 *   The answer is guaranteed to be unique.
 *
 * Follow-up: your algorithm's time complexity must be better than O(n log n),
 * where n is the array's size.
 *
 * Hint (only if stuck): counting is the easy part. Sorting the counts works but
 * is O(n log n). A number's frequency can't be more than n... what if the
 * frequency itself were an array index?
 *
 * Approach: TODO
 * Time:  O(n) + O(n) + O(n)
 * Space: O(u) where u is unique numbers. and O(n + u) for the sort array since u <= n, O(n)
 */

export function topKFrequent(nums: number[], k: number): number[] {
  const freqHash = new Map<number, number>();
  for (const num of nums) {
    const freq = freqHash.get(num) ?? 0;

    freqHash.set(num, freq + 1);
  }

  const freqArray: number[][] = Array.from(
    { length: nums.length + 1 },
    () => [],
  );
  for (const [key, value] of freqHash.entries()) {
    freqArray[value].push(key);
  }

  const returnArray: number[] = [];

  for (let i = freqArray.length - 1; i > -1; i--) {
    for (const num of freqArray[i]) {
      returnArray.push(num);
      if (returnArray.length === k) return returnArray;
    }
  }

  return returnArray;
}

console.log(topKFrequent([1, 1, 1, 2, 2, 3], 2));

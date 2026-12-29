/**
 * LeetCode #125: Valid Palindrome (Easy)
 * https://leetcode.com/problems/valid-palindrome/
 *
 * A phrase is a palindrome if, after converting all uppercase letters into
 * lowercase letters and removing all non-alphanumeric characters, it reads the
 * same forward and backward. Alphanumeric characters include letters and
 * numbers.
 *
 * Given a string `s`, return `true` if it is a palindrome, or `false`
 * otherwise.
 *
 * Examples:
 *   s = "A man, a plan, a canal: Panama"  ->  true   ("amanaplanacanalpanama")
 *   s = "race a car"                      ->  false  ("raceacar")
 *   s = " "                               ->  true   (empty after cleaning)
 *
 * Constraints:
 *   1 <= s.length <= 2 * 10^5
 *   s consists only of printable ASCII characters.
 *
 * Follow-up: can you solve it in O(1) extra space, without building a cleaned
 * copy of the string?
 *
 * Hint (only if stuck): a palindrome's first and last characters match, then
 * the next pair in, and so on. What should happen when one of the two you're
 * looking at isn't a letter or number?
 *
 * Approach: In order to avoid using more than O(1) extra space,
 * we step through the existing string from both ends
 * ignoring non alphanumeric characters comparing like edges
 * Time:  O(n) Loop is at most of n length. The nested loops only move one way with bounds so still O(n).
 * Space: O(1) We don't use any extra space, only two input variables, instead work on the input string.
 */

const isAlphanumeric = (ch: string) => /[a-zA-Z0-9]/.test(ch);

export function isPalindrome(s: string): boolean {
  let left = 0;
  let right = s.length - 1;

  while (left < right) {
    while (!isAlphanumeric(s[left])) {
      left++;
      if (left < right) return true; // No alphanumerics exist
    }

    while (!isAlphanumeric(s[right])) {
      right--;
    }

    if (s[left].toLowerCase() === s[right].toLowerCase()) {
      left++;
      right--;
      continue;
    }
    return false;
  }

  return true;
}

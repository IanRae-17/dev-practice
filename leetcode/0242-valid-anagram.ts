/**
 * LeetCode #242: Valid Anagram (Easy)
 * https://leetcode.com/problems/valid-anagram/
 *
 * Given two strings `s` and `t`, return true if `t` is an anagram of `s`,
 * and false otherwise.
 *
 * An anagram uses exactly the same letters, each the same number of times,
 * in any order.
 *
 * Examples:
 *   s = "anagram", t = "nagaram"  ->  true
 *   s = "rat",     t = "car"      ->  false
 *
 * Constraints:
 *   1 <= s.length, t.length <= 5 * 10^4
 *   s and t consist of lowercase English letters.
 *
 * Follow-up: what if the inputs could contain Unicode characters?
 * The map accepts any string so the approach generalizes to Unicode.
 * One caveat being that s[i] reads in UTF-16 code units, so an emoji is read as two halves.
 * This means different characters can share the same halves, which gives a false true.
 * This is fixed by looping w/ for(const ch of s) instead.
 *
 * Approach: Count the number of instances a letter appears in a string. Build a frequency map for each string then compare.
 * Time:  O(n) => Two loops length of the string & length of unique chars.
 * Space: O(1) => More accurately O(k) where k is the size of the alphabet, 26, k grows when Unicode is added.
 */

export function isAnagram(s: string, t: string): boolean {
  if (s.length !== t.length) return false;
  const sHash = new Map<string, number>();
  const tHash = new Map<string, number>();

  for (let i = 0; i < s.length; i++) {
    if (sHash.has(s[i])) {
      sHash.set(s[i], sHash.get(s[i])! + 1);
    } else {
      sHash.set(s[i], 1);
    }

    if (tHash.has(t[i])) {
      tHash.set(t[i], tHash.get(t[i])! + 1);
    } else {
      tHash.set(t[i], 1);
    }
  }

  for (const [key, val] of sHash) {
    if (tHash.get(key) !== val) {
      return false;
    }
  }

  return true;
}

// Quick checks. Run with: bun leetcode/0242-valid-anagram.ts
const cases: [string, string, boolean][] = [
  ["anagram", "nagaram", true],
  ["rat", "car", false],
  ["a", "a", true],
  ["a", "ab", false],
  ["ab", "a", false],
  ["aacc", "ccac", false],
  ["listen", "silent", true],
];

for (const [s, t, expected] of cases) {
  const result = isAnagram(s, t);
  const pass = result === expected;
  console.log(
    `${pass ? "PASS" : "FAIL"}  isAnagram("${s}", "${t}") -> ${result}  expected ${expected}`,
  );
}

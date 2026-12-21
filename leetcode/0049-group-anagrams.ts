/**
 * LeetCode #49: Group Anagrams (Medium)
 * https://leetcode.com/problems/group-anagrams/
 *
 * Given an array of strings `strs`, group the anagrams together.
 * You can return the answer in any order.
 *
 * Examples:
 *   strs = ["eat","tea","tan","ate","nat","bat"]  ->  [["bat"],["nat","tan"],["ate","eat","tea"]]
 *   strs = [""]                                   ->  [[""]]
 *   strs = ["a"]                                  ->  [["a"]]
 *
 * Constraints:
 *   1 <= strs.length <= 10^4
 *   0 <= strs[i].length <= 100
 *   strs[i] consists of lowercase English letters.
 *
 * Hint (only if stuck): you already know how to tell if two words are anagrams (LC 242).
 * What could you use as a hash map *key* so every anagram lands in the same bucket?
 *
 * Approach: Normalize the strings and add them to a hash map for O(1) lookup. In this case normalize by alphabetizing.
 * Time:  (let n = number of strings, k = max string length) O(n) for loop, O(k log k) for sort. O(n * k log k)
 * Space: O(n * k) Worst case it stores n strings of k length.
 */

export function groupAnagrams(strs: string[]): string[][] {
  const anagramGroup = new Map<string, string[]>();

  for (const st of strs) {
    const alphaSt = st.split("").sort().join("");

    const group = anagramGroup.get(alphaSt) ?? [];
    group.push(st);
    anagramGroup.set(alphaSt, group);
  }

  return [...anagramGroup.values()];
}

// Quick checks. Run with: bun leetcode/0049-group-anagrams.ts
// Order doesn't matter, so both sides are normalized before comparing.
const normalize = (groups: string[][]): string =>
  JSON.stringify(
    groups
      .map((g) => [...g].sort())
      .sort((a, b) => a.join().localeCompare(b.join())),
  );

const cases: [string[], string[][]][] = [
  [
    ["eat", "tea", "tan", "ate", "nat", "bat"],
    [["bat"], ["nat", "tan"], ["ate", "eat", "tea"]],
  ],
  [[""], [[""]]],
  [["a"], [["a"]]],
  [["", ""], [["", ""]]],
  [
    ["abc", "def"],
    [["abc"], ["def"]],
  ],
  [
    ["ab", "ba", "abb", "bab"],
    [
      ["ab", "ba"],
      ["abb", "bab"],
    ],
  ],
  [
    ["aab", "abb"],
    [["aab"], ["abb"]],
  ],
];

for (const [strs, expected] of cases) {
  const result = groupAnagrams(strs);
  const pass = normalize(result) === normalize(expected);
  console.log(
    `${pass ? "PASS" : "FAIL"}  groupAnagrams(${JSON.stringify(strs)}) -> ${JSON.stringify(result)}`,
  );
}

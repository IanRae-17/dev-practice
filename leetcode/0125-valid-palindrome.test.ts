import { describe, expect, test } from "vitest";
import { isPalindrome } from "./0125-valid-palindrome";

describe("is string a valid palindrome", () => {
  test.each([
    { s: "A man, a plan, a canal: Panama", expected: true }, // LeetCode example 1
    { s: "race a car", expected: false }, // LeetCode example 2
    { s: " ", expected: true }, // LeetCode example 3, empty after cleaning
    { s: "a", expected: true }, // minimum length
    { s: ".,!?", expected: true }, // only punctuation
    { s: "abba", expected: true }, // even length
    { s: "abca", expected: false }, // ends match, middle doesn't
    { s: "Aa", expected: true }, // differs only by case
    { s: "0P", expected: false }, // digit vs letter
    { s: "1a2", expected: false }, // digits must be compared, not skipped
    { s: "12 21", expected: true }, // digits only
    { s: "a_a", expected: true }, // underscore isn't alphanumeric
    { s: "ab_a", expected: true }, // underscore skipped, leaves "aba"?
    { s: ",,,a", expected: true }, // punctuation on one side only
    { s: "a,,a", expected: true }, // pointers cross in the middle
  ])("returns $expected for $s", ({ s, expected }) => {
    expect(isPalindrome(s)).toEqual(expected);
  });
});

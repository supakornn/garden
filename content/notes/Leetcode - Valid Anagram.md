---
title: Leetcode - Valid Anagram
tags:
  - seed
  - leetcode
created: 2026-11-08
---
[Valid Anagram on LeetCode](https://leetcode.com/problems/valid-anagram/)

> Can I rearrange the letters in `s` to make `t`? The order doesn't matter, but the number of times each letter appears does. So `"aab"` and `"aba"` are anagrams, but `"aab"` and `"abb"` aren't.

## Brute Force Approach

The simplest way I'd try is sorting both strings. If they have the same letters in the same amounts, they'll look identical after sorting. For example, `"aab"` and `"aba"` both become `"aab"`.

```java
class Solution {
    public boolean isAnagram(String s, String t) {
        if (s.length() != t.length()) {
            return false;
        }

        char[] first = s.toCharArray();
        char[] second = t.toCharArray();
        Arrays.sort(first);
        Arrays.sort(second);
        return Arrays.equals(first, second);
    }
}
```

- **Time complexity** is O(n log n) using the usual comparison-sort bound. Sorting takes more time than comparing the two arrays.
- **Space complexity** is O(n) because I copy both strings into character arrays.

## Optimal Approach

I don't actually need to sort the letters. I just need each letter to appear the same number of times in both strings. Since the problem only uses lowercase English letters, 26 counters are enough.

I add one for each letter in `s` and subtract one for each letter in `t`. If the strings are anagrams, those counts cancel out. For `"aab"` and `"abb"`, the `a` counter ends at `+1` and the `b` counter ends at `-1`, so they don't match.

```java
class Solution {
    public boolean isAnagram(String s, String t) {
        if (s.length() != t.length()) {
            return false;
        }

        int[] charCount = new int[26];

        for(int i = 0; i < s.length(); i++) {
            charCount[s.charAt(i) - 'a']++;
            charCount[t.charAt(i) - 'a']--;
        }

        for(int count : charCount) {
            if (count != 0) {
                return false;
            }
        }

        return true;
    }
}
```

- **Time complexity** is O(n). I walk through both strings once, then check 26 counters.
- **Space complexity** is O(1). The array always has 26 entries.
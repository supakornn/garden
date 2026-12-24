---
title: Leetcode - Group Anagrams
tags:
  - seed
  - leetcode
created: 2026-11-11
---
[Group Anagrams on LeetCode](https://leetcode.com/problems/group-anagrams/)

> In [[Leetcode - Valid Anagram|Valid Anagram]], I checked whether two words had the same letters. Here I want to put every word with its anagrams. For example, `["eat", "tea", "tan", "ate", "nat", "bat"]` can become `[["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]`. The groups can come back in any order.

## Brute Force Approach

The first thing I'd try is sorting the letters in each word. `"eat"`, `"tea"`, and `"ate"` all sort to `"aet"`, so I use `"aet"` as the key for their group. I keep the original words in the group, not the sorted versions.

```java
class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        Map<String, List<String>> groups = new HashMap<>();

        for (int i = 0; i < strs.length; i++) {
            char[] letters = strs[i].toCharArray();
            Arrays.sort(letters);
            String key = new String(letters);
            
            if (!groups.containsKey(key)) {
                groups.put(key, new ArrayList<>());
            }

            groups.get(key).add(strs[i]);
        }

        return new ArrayList<>(groups.values());
    }
}
```

Let `n` be the number of words, `L` the total number of letters, and `m` the length of the longest word.

- **Time complexity** is O(n + L log(m + 1)), using the usual comparison-sort bound and average-case hash map operations.
- **Space complexity** is O(n + L) in the worst case, including the groups and the sorted keys.

## Optimal Approach

I don't need to sort each word if I can count its letters instead. Since the input uses lowercase English letters, I can use the same 26 counters from Valid Anagram. I reset them for each word, then turn the counts into a map key. Anagrams end up with exactly the same key.

The `$` keeps neighboring counts separate. Without it, counts of `1` and `11` would look the same as `11` and `1` after joining them. With it, `$1$11` and `$11$1` are different keys.

```java
class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        if(strs.length == 0) {
            return new ArrayList();
        }

        Map<String, List> ansMap = new HashMap<>();

        int[] count = new int[26];

        for(String s : strs) {
            Arrays.fill(count,0);

            for(char c : s.toCharArray()) {
                count[c - 'a']++;
            }

            StringBuilder sb = new StringBuilder("");

            for(int i = 0; i < 26; i++) {
                sb.append("$");
                sb.append(count[i]);
            }

            String key = sb.toString();

            if(!ansMap.containsKey(key)) {
                ansMap.put(key, new ArrayList());
            }

            ansMap.get(key).add(s);
        }

        return new ArrayList(ansMap.values());
    }
}
```

- **Time complexity** is O(n + L) on average. I count each letter once and build a key from 26 counts for each word.
- **Space complexity** is at most O(n + L), including the groups and their keys. The count array itself only has 26 entries.

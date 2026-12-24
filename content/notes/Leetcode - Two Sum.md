---
title: Leetcode - Two Sum
tags:
  - seed
  - leetcode
created: 2026-11-10
---
[Two Sum on LeetCode](https://leetcode.com/problems/two-sum/)

> Which two numbers in `nums` add up to `target`? I need to return their **indices**, not the numbers themselves, and I can't use the same index twice. For `[2, 7, 11, 15]` with a target of `9`, the answer is `[0, 1]` because `2 + 7 = 9`. Either order is fine.

## Brute Force Approach

My first thought is to pick a number and try pairing it with everything after it. Starting the second loop at `i + 1` means I never pair a number with itself or check the same pair twice.

```java
class Solution {
    public int[] twoSum(int[] nums, int target) {
        for (int i = 0; i < nums.length; i++) {
            for (int j = i + 1; j < nums.length; j++) {
                if (nums[i] + nums[j] == target) {
                    return new int[] {i, j};
                }
            }
        }
        return new int[] {};
    }
}
```

- **Time complexity** is O(n²) in the worst case, if the matching pair is the last one I check.
- **Space complexity** is O(1).

## Optimal Approach

For each number, I subtract it from `target` to figure out what its partner has to be. Instead of scanning for that number, I keep a hash map from each number I've seen to its index. I need the index because that's what the problem asks me to return.

I look up the partner **before** saving the current number so it can't match itself. With `[3, 3]` and a target of `6`, the first `3` isn't allowed to match itself. I save it, then the second `3` finds it at index `0`.

```java
class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> map = new HashMap<>();

        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];

            if (map.containsKey(complement)) {
                return new int[] {i, map.get(complement)};
            }

            map.put(nums[i], i);
        }

        return new int[] {};
    }
}
```

- **Time complexity** is O(n) on average. I make one pass, and hash map lookups and insertions take O(1) on average.
- **Space complexity** is O(n) in the worst case, since the map can hold almost every number before I find a match.
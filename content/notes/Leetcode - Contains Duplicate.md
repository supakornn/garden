---
title: Leetcode - Contains Duplicate
tags:
  - seed
  - leetcode
created: 2026-11-08
---
[Contains Duplicate on LeetCode](https://leetcode.com/problems/contains-duplicate/)

> Does any number show up more than once in `nums`? `[1, 2, 3, 1]` returns `true` because `1` shows up twice. `[1, 2, 3, 4]` returns `false`.

## Brute Force Approach

The first thing I'd try is picking a number and looking for it in the rest of the array. If I find a match, I can stop right there. The inner loop starts at `i + 1` so I don't compare a number with itself or check a pair I've already seen.

```java
class Solution {
    public boolean containsDuplicate(int[] nums) {
        for (int i = 0; i < nums.length; i++) {
            for (int j = i + 1; j < nums.length; j++) {
                if (nums[i] == nums[j]) {
                    return true;
                }
            }
        }
        return false;
    }
}
```

- **Time:** O(n²) in the worst case, when all values are distinct and every pair is checked.
- **Space:** O(1) extra space.

## Optimal Approach

Instead of looking ahead every time, what if I just remember the numbers I've already seen? That's what the hash set is for. In `[1, 2, 3, 1]`, I add `1`, `2`, and `3` as I go. When I get to the last `1`, it's already in the set, so I return `true`.

The trade-off: I use more memory, but I only need one pass through the array.

```java
class Solution {
    public boolean containsDuplicate(int[] nums) {
        HashSet<Integer> seem = new HashSet<>();

        for (int num : nums) {
            if (seem.contains(num)) {
                return true;
            }

            seem.add(num);
        }

        return false;
    }
}
```

- **Time:** O(n) on average, where n is the array length. Hash set lookups and insertions take O(1) on average.
- **Space:** O(n) in the worst case, when all values are distinct and the set stores all of them.
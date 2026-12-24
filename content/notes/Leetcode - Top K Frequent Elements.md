---
title: Leetcode - Top K Frequent Elements
tags:
  - seed
  - leetcode
created: 2026-11-19
---
[Top K Frequent Elements on LeetCode](https://leetcode.com/problems/top-k-frequent-elements/)

> Which `k` numbers show up the most? In `[1, 1, 1, 2, 2, 3]` with `k = 2`, I'd return `[1, 2]`. The number `1` appears three times, and `2` appears twice. The answer can come back in any order.

## Brute Force Approach

The first thing I'd try is counting how often each number appears. Then I can sort the distinct numbers by frequency, from most frequent to least frequent, and take the first `k`. It works, but I'm sorting every distinct number even if I only need a few of them.

```java
class Solution {
    public int[] topKFrequent(int[] nums, int k) {
        Map<Integer, Integer> count = new HashMap<>();

        for (int i = 0; i < nums.length; i++) {
            int n = nums[i];
            count.put(n, count.getOrDefault(n, 0) + 1);
        }

        List<Integer> values = new ArrayList<>(count.keySet());
        values.sort((a, b) -> Integer.compare(count.get(b), count.get(a)));

        int[] ans = new int[k];
        for (int i = 0; i < k; i++) {
            ans[i] = values.get(i);
        }
        
        return ans;
    }
}
```

Let `n` be the array length and `u` be the number of distinct values.

- **Time complexity** is O(n + u log u) with average-case hash map operations.
- **Space complexity** is O(u) extra space for the frequency map and the list of distinct values.

## Optimal Approach

What if I only keep the best `k` numbers I've seen so far? I still count everything first, but instead of sorting all the distinct numbers, I use a min-heap. The heap stores the numbers themselves, and the comparator uses their **frequencies**, not their values. That puts the least frequent number in the heap at the front.

I add each distinct number to the heap. If that gives me more than `k` numbers, I remove the least frequent one. In the example, once all three numbers have been considered, `3` is the one that gets dropped because it only appears once. The heap ends up with `1` and `2`. Polling can give me `[2, 1]`, which is fine because the answer doesn't have to be sorted.

```java
class Solution {
    public int[] topKFrequent(int[] nums, int k) {
        if(k == nums.length) {
            return nums;
        }

        Map<Integer, Integer> count = new HashMap<>();

        for (int n : nums) {
            count.put(n, count.getOrDefault(n, 0) + 1);
        }

        Queue<Integer> heap = new PriorityQueue<>(
            (a,b) -> count.get(a) - count.get(b)
        );

        for(int n : count.keySet()) {
            heap.add(n);

            if(heap.size() > k) {
                heap.poll();
            }
        }

        int[] ans = new int[k];
        for(int i = 0; i < k; i++) {
            ans[i] = heap.poll();
        }

        return ans;
    }
}
```

- **Time complexity** is O(n + u log(k + 1)) with average-case hash map operations. The heap never grows beyond `k + 1` entries.
- **Space complexity** is O(u) extra space. The map stores `u` counts and the heap uses O(k) space.

The heap saves work when `k` is small. A bucket-based approach can get to O(n) time by grouping numbers by frequency instead.

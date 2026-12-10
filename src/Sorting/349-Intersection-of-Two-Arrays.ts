/* 


349. Intersection of Two Arrays
Given two integer arrays nums1 and nums2, return an array of their intersection. Each element in the result must be unique and you may return the result in any order.

 

Example 1:

Input: nums1 = [1,2,2,1], nums2 = [2,2]
Output: [2]
Example 2:

Input: nums1 = [4,9,5], nums2 = [9,4,9,8,4]
Output: [9,4]
Explanation: [4,9] is also accepted.
 

Constraints:

1 <= nums1.length, nums2.length <= 1000
0 <= nums1[i], nums2[i] <= 1000


##
Problem-349 : Set(349)-Intersection of Two Arrays
Goal: Find the common elements between two arrays. Each element must appear only once in the result.

Key Approach:

I can solve this problem using Set.

A Set stores unique values and provides an efficient way to check whether an element exists.

Steps:
1. Create a Set from nums1 to remove duplicate elements.
2. Create an empty Set called result to store common elements.
3. Iterate through nums2.
4. Check whether the current element exists in the first Set.
5. If it exists, add it to the result Set.
6. Finally, convert the result Set into an array using Array.from().
Example:
nums1 = [1, 2, 2, 1]
nums2 = [2, 2]

set1 = {1, 2}
result = {2}


Final answer: [2]

Why use Set?
- Automatically removes duplicate elements.
- Provides efficient element lookup.
- Ensures the result contains only unique elements.
Complexity:
- Time: O(n + m) — We create a Set and traverse the second array.
- Space: O(n + m) — We store unique elements in Sets.


*/

function intersection(nums1: number[], nums2: number[]): number[] {
    const set1 = new Set(nums1);
    const result = new Set<number>();

    for (const num of nums2) {
        if (set1.has(num)) {
            result.add(num);
        }
    }

    return Array.from(result);
}

// Console examples

console.log(intersection([1, 2, 2, 1], [2, 2]));
// [2]

console.log(intersection([4, 9, 5], [9, 4, 9, 8, 4]));
// [9, 4] or [4, 9]

console.log(intersection([1, 2, 3], [4, 5, 6]));
// []

console.log(intersection([1, 1, 1], [1, 1]));
// [1]

console.log(intersection([0, 1, 2], [0, 2, 2]));
// [0, 2]
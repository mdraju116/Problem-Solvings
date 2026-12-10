/* 
88. Merge Sorted Array

You are given two integer arrays nums1 and nums2, sorted in non-decreasing order, and two integers m and n, representing the number of elements in nums1 and nums2 respectively.

Merge nums1 and nums2 into a single array sorted in non-decreasing order.

The final sorted array should not be returned by the function, but instead be stored inside the array nums1. To accommodate this, nums1 has a length of m + n, where the first m elements denote the elements that should be merged, and the last n elements are set to 0 and should be ignored. nums2 has a length of n.

 

Example 1:

Input: nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3
Output: [1,2,2,3,5,6]
Explanation: The arrays we are merging are [1,2,3] and [2,5,6].
The result of the merge is [1,2,2,3,5,6] with the underlined elements coming from nums1.
Example 2:

Input: nums1 = [1], m = 1, nums2 = [], n = 0
Output: [1]
Explanation: The arrays we are merging are [1] and [].
The result of the merge is [1].
Example 3:

Input: nums1 = [0], m = 0, nums2 = [1], n = 1
Output: [1]
Explanation: The arrays we are merging are [] and [1].
The result of the merge is [1].
Note that because m = 0, there are no elements in nums1. The 0 is only there to ensure the merge result can fit in nums1.
 

Constraints:

nums1.length == m + n
nums2.length == n
0 <= m, n <= 200
1 <= m + n <= 200
-109 <= nums1[i], nums2[j] <= 109



##
Problem-88 : Two Pointers(88)-Merge Sorted Array
Goal: Merge two sorted arrays into nums1 in non-decreasing order. Modify nums1 directly without returning anything.

Key Approach:

I can solve this problem using Three Pointers (Two Pointers from the End).

Instead of merging from the beginning, I start from the end of both arrays and place the largest elements at the end of nums1.

I need three pointers:
- i = m - 1 → Points to the last valid element of nums1.
- j = n - 1 → Points to the last element of nums2.
- k = m + n - 1 → Points to the last position of nums1.
Steps:
1. Compare the elements at nums1[i] and nums2[j].
2. Place the larger element at nums1[k].
3. Decrease the corresponding pointer and also decrease k.
4. Continue while j >= 0.
5. If elements remain in nums1, they are already in their correct positions.
Example:
nums1 = [1, 2, 3, 0, 0, 0]
nums2 = [2, 5, 6]

m = 3, n = 3


Step	Comparison	Placement	nums1
1	3 vs 6	Place 6	[1,2,3,0,0,6]
2	3 vs 5	Place 5	[1,2,3,0,5,6]
3	3 vs 2	Place 3	[1,2,3,3,5,6]
4	2 vs 2	Place 2	[1,2,2,3,5,6]

Final result: [1, 2, 2, 3, 5, 6]

Why use Three Pointers?
- Both arrays are already sorted.
- We can merge them without creating another array.
- Starting from the end prevents overwriting valid elements in nums1.
- We only need to process the remaining elements of nums2.
Complexity:
- Time: O(m + n) — Each element is processed at most once.
- Space: O(1) — We modify nums1 in-place.
*/






/*
 Do not return anything, modify nums1 in-place instead.
 */

function merge(nums1: number[], m: number, nums2: number[], n: number): void {
    let i = m - 1;
    let j = n - 1;
    let k = m + n - 1;

    while (j >= 0) {
        if (i >= 0 && nums1[i]! > nums2[j]!) {
            nums1[k] = nums1[i]!;
            i--;
        } else {
            nums1[k] = nums2[j]!;
            j--;
        }

        k--;
    }
}

// Console examples

// Example 1
const nums1 = [1, 2, 3, 0, 0, 0];
merge(nums1, 3, [2, 5, 6], 3);
console.log(nums1); // [1, 2, 2, 3, 5, 6]

// Example 2
const nums2 = [1];
merge(nums2, 1, [], 0);
console.log(nums2); // [1]

// Example 3
const nums3 = [0];
merge(nums3, 0, [1], 1);
console.log(nums3); // [1]
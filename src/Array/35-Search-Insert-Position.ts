/* 
35. Search Insert Position
Given a sorted array of distinct integers and a target value, return the index if the target is 
found. If not, return the index where it would be if it were inserted in order.

You must write an algorithm with O(log n) runtime complexity.


Example 1:
Input: nums = [1,3,5,6], target = 5
Output: 2

Example 2:
Input: nums = [1,3,5,6], target = 2
Output: 1

Example 3:
Input: nums = [1,3,5,6], target = 7
Output: 4
 

Constraints:
1 <= nums.length <= 104
-104 <= nums[i] <= 104
nums contains distinct values sorted in ascending order.
-104 <= target <= 104

Topics
Array
Binary Search




## Explanation

Goal: Find the target index, or the index where it should be inserted.
The array is already sorted in ascending order, so I don't need to check every element one by one.
Since the array is sorted, I can use Binary Search to eliminate half of the search area at each step. This helps achieve an O(log n) runtime complexity.

Key Approach:
I need to find the middle index (mid):
mid = Math.floor((left + right) / 2)

Where:
left = starting index.
right = ending index.
If nums[mid] === target → return mid.
If nums[mid] < target → move left to mid + 1.
If nums[mid] > target → move right to mid - 1.
Continue the loop until left > right.

Finally, return left, which represents the target's insertion position if it wasn't found.



*/

function searchInsert(nums: number[], target: number): number {
    let left = 0;
    let right = nums.length - 1;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);

        if (nums[mid] === target) {
            return mid;
        }

        if (nums[mid]! < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return left;
};

console.log(searchInsert([1,3,5,6],5));//2
console.log(searchInsert([1,3,5,6],2));//1
console.log(searchInsert([1,3,5,6],7));//4

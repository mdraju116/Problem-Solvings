/* 

26. Remove Duplicates from Sorted Array
You are given an integer array nums sorted in non-decreasing order. Let k be the number of 
distinct elements in nums.

Your task is to:

Modify nums in-place so that its first k elements contain each distinct value exactly once, in sorted order.
Return k.
Only the first k elements of nums are checked. The remaining elements can have any value, 
and you do not need to change the length of the array.


Custom Judge:
The judge will test your solution with the following code:

int[] nums = [...]; // Input array
int[] expectedNums = [...]; // The expected answer with correct length

int k = removeDuplicates(nums); // Calls your implementation

assert k == expectedNums.length;
for (int i = 0; i < k; i++) {
    assert nums[i] == expectedNums[i];
}
If all assertions pass, then your solution will be accepted.

 

Example 1:
Input: nums = [1,1,2]
Output: 2, nums = [1,2,_]
Explanation: Your function should return k = 2, with the first two elements of nums being 1 and 2 respectively.
It does not matter what you leave beyond the returned k (hence they are underscores).

Example 2:
Input: nums = [0,0,1,1,1,2,2,3,3,4]
Output: 5, nums = [0,1,2,3,4,_,_,_,_,_]
Explanation: Your function should return k = 5, with the first five elements of nums being 0, 1, 2, 3, and 4 respectively.
It does not matter what you leave beyond the returned k (hence they are underscores).
 

Constraints:

1 <= nums.length <= 3 * 104
-100 <= nums[i] <= 100
nums is sorted in non-decreasing order.
 
Topics
Array
Two Pointers

Hint 1
In this problem, the key point to focus on is the input array being sorted. As far as duplicate elements are concerned, what is their positioning in the array when the given array is sorted? Look at the image below for the answer. If we know the position of one of the elements, do we also know the positioning of all the duplicate elements?
Hint 2
We need to modify the array in-place and the size of the final array would potentially be smaller than the size of the input array. So, we ought to use a two-pointer approach here. One, that would keep track of the current element in the original array and another one for just the unique elements.
Hint 3
Essentially, once an element is encountered, you simply need to bypass its duplicates and move on to the next unique element.


##Explanation

Goal: Remove duplicate elements from a sorted array in-place and return the number of unique elements (k).
Since the array is already sorted, duplicate values are always positioned next to each other. So, I can use the Two Pointers approach to solve this problem efficiently.

Key Approach:
Initialize two pointers:
i = tracks the position of the last unique element.
j = iterates through the array to find the next unique element.

At each iteration:
Compare nums[j] with nums[i].
If they are different, we have found a new unique element.
Move i forward (i++).
Copy the new unique element to nums[i].
Continue until j reaches the end of the array.
Finally, return i + 1, which represents the number of unique elements.

Why use Two Pointers?
One pointer tracks the unique elements, while the other checks the remaining elements. This allows us to modify the original array without creating another array.

Complexity:
Time: O(n)
Space: O(1)


*/



function removeDuplicates(nums: number[]): number {
    let i = 0;

    for (let j = 1; j < nums.length; j++) {
        if (nums[j] !== nums[i]) {
            i++;
            nums[i] = nums[j]!;
        }
    }

    return i + 1;
}

console.log(removeDuplicates([1,1,2]));//2
console.log(removeDuplicates([0,0,1,1,1,2,2,3,3,4]));//5


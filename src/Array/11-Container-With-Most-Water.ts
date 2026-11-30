/* 
11. Container With Most Water

You are given an integer array height of length n. There are n vertical lines drawn such that 
the two endpoints of the ith line are (i, 0) and (i, height[i]).
Find two lines that together with the x-axis form a container, such that the container contains the 
most water.

Return the maximum amount of water a container can store.

Notice that you may not slant the container.

 

Example 1:
Input: height = [1,8,6,2,5,4,8,3,7]
Output: 49
Explanation: The above vertical lines are represented by array [1,8,6,2,5,4,8,3,7]. 
In this case, the max area of water (blue section) the container can contain is 49.

Example 2:
Input: height = [1,1]
Output: 1
 

Constraints:
n == height.length
2 <= n <= 105
0 <= height[i] <= 104
 

Topics
Array
Two Pointers
Greedy



Hint 1
If you simulate the problem, it will be O(n^2) which is not efficient.
Hint 2
Try to use two-pointers. Set one pointer to the left and one to the right of the array. Always move the pointer that points to the lower line.
Hint 3
How can you calculate the amount of water at each step?



##Explanation

Goal: Find two lines that can contain the maximum amount of water.
Since checking every possible pair would take O(n²) time, I can use the Two Pointers approach to achieve O(n) runtime complexity.

Key Approach:
Initialize two pointers:
left = starting index (0).
right = ending index (height.length - 1).

At each iteration:
Calculate the width: right - left.
Find the shorter height: Math.min(height[left], height[right]).
Calculate the current area: width * currentHeight.
Update maxWater if the current area is greater.
Move the pointer pointing to the shorter line:
If height[left] < height[right] → move left forward (left++).
Otherwise → move right backward (right--).
Continue until left >= right.
Finally, return maxWater, which stores the maximum water area found.

Why move the shorter pointer?
The shorter line limits the water level. Moving the taller pointer only reduces the width without improving the limiting height. Moving the shorter pointer gives us a chance to find a taller boundary.

Complexity:
Time: O(n)
Space: O(1)

*/


function maxArea(height: number[]): number {

    let left = 0;
    let right = height.length - 1;
    let maxWater = 0;

    while (left <= right) {
        const width = right - left;
        const currentHeight = Math.min(height[left]!, height[right]!);
        const currentArea = width * currentHeight;

        if (currentArea > maxWater) {
            maxWater = currentArea;
        }
        if (height[left]! < height[right]!) {
            left++;
        } else {
            right--;
        }

    }
    return maxWater;
};

console.log(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]));//49
console.log(maxArea([1, 1]));//1

/* 

64. Minimum Path Sum
Given a m x n grid filled with non-negative numbers, find a path from top left to bottom right, 
which minimizes the sum of all numbers along its path.

Note: You can only move either down or right at any point in time.

 

Example 1:
Input: grid = [[1,3,1],[1,5,1],[4,2,1]]
Output: 7
Explanation: Because the path 1 → 3 → 1 → 1 → 1 minimizes the sum.

Example 2:
Input: grid = [[1,2,3],[4,5,6]]
Output: 12
 

Constraints:

m == grid.length
n == grid[i].length
1 <= m, n <= 200
0 <= grid[i][j] <= 200

Topics
Array
Dynamic Programming
Matrix


Explanation:
Goal: Find the minimum possible sum of numbers along a path from the top-left corner to the bottom-right corner of an m × n grid. I can only move either right or down.

Key Approach:

I can solve this problem using Dynamic Programming (Bottom-Up Approach).

I can use the given grid itself as the DP table to store the minimum path sum to reach each cell.

At each cell, I have two possible ways to arrive:
1. From the top: Move down from the cell above.
2. From the left: Move right from the cell on the left.
I need to choose the path with the smaller sum and add the current cell's value.
- The top-left cell remains unchanged because it is the starting point.
- For the first row, I can only move from the left.
- For the first column, I can only move from the top.
- For every other cell, I choose the minimum between the top and left cells.
For every other cell, I use this formula:
grid[i][j] += Math.min(grid[i - 1][j], grid[i][j - 1]);


Finally, return grid[m - 1][n - 1], which contains the minimum path sum to reach the bottom-right corner.

Why use Dynamic Programming?
- Each cell depends on the minimum path sums calculated for the cell above and the cell on the left.
- We calculate each cell only once.
- This avoids unnecessary repeated calculations.
- Using the original grid as the DP table saves extra space.
Complexity:
- Time: O(m × n) — We visit every cell once.
- Space: O(1) auxiliary space — We update the given grid directly.


*/


function minPathSum(grid: number[][]): number {
    const m = grid.length;
    const n = grid[0]!.length;

    // Update the first row
    for (let j = 1; j < n; j++) {
        grid[0]![j]! += grid[0]![j - 1]!;
    }

    // Update the first column
    for (let i = 1; i < m; i++) {
        grid[i]![0] = grid[i]![0]! + grid[i - 1]![0]!;
    }

    // Calculate minimum path sum for remaining cells
    for (let i = 1; i < m; i++) {
        for (let j = 1; j < n; j++) {
            grid[i]![j] = grid[i]![j]! + Math.min(
                grid[i - 1]![j]!,
                grid[i]![j - 1]!
            );
        }
    }

    return grid[m - 1]![n - 1]!;
}

// Console examples
console.log(minPathSum([[1, 3, 1], [1, 5, 1], [4, 2, 1]])); // 7
console.log(minPathSum([[1, 2, 3], [4, 5, 6]]));             // 12
console.log(minPathSum([[1]]));                             // 1
console.log(minPathSum([[1, 2, 3]]));                       // 6
console.log(minPathSum([[1], [2], [3]]));                   // 6

/* 

62. Unique Paths
There is a robot on an m x n grid. The robot is initially located at the top-left 
corner (i.e., grid[0][0]). The robot tries to move to the bottom-right corner 
(i.e., grid[m - 1][n - 1]). The robot can only move either down or right at any point in time.

Given the two integers m and n, return the number of possible unique paths that the robot can 
take to reach the bottom-right corner.

The test cases are generated so that the answer will be less than or equal to 2 * 109.

 

Example 1:
Input: m = 3, n = 7
Output: 28

Example 2:
Input: m = 3, n = 2
Output: 3
Explanation: From the top-left corner, there are a total of 3 ways to reach the bottom-right corner:
1. Right -> Down -> Down
2. Down -> Down -> Right
3. Down -> Right -> Down
 

Constraints:
1 <= m, n <= 100

#Explanation
Goal: Find the total number of unique paths from the top-left corner to the bottom-right corner of an m × n grid. The robot can only move right or down.

Key Approach:
I can solve this problem using Dynamic Programming (2D Array).

I need a 2D array called dp to store the number of unique paths to reach each cell.

At each cell, I have two possible ways to arrive:
1. From the top: Move down from the cell above.
2. From the left: Move right from the cell on the left.
So, I add both values to calculate the total number of paths for the current cell.
- The first row contains only 1 because there is only one way to reach each cell (moving right).
- The first column contains only 1 because there is only one way to reach each cell (moving down).
For every other cell, I use this formula:

dp[i][j] = dp[i - 1][j] + dp[i][j - 1]

Finally, return dp[m - 1][n - 1], which contains the total number of unique paths.

Why use Dynamic Programming?
Dynamic Programming helps us solve this problem by reusing previously calculated results instead of calculating the same paths repeatedly.
- Each cell depends on the results of the cell above and the cell on the left.
- We calculate each cell only once.
- This avoids unnecessary repeated calculations.

Complexity:
- Time: O(m × n) — We visit every cell once.
- Space: O(m × n) — We store the results in a 2D array.




*/


function uniquePaths(m: number, n: number): number {
    const dp: number[][] = Array.from(
        { length: m },
        () => Array(n).fill(1)
    );

    for (let i = 1; i < m; i++) {
        for (let j = 1; j < n; j++) {
            dp[i]![j] = dp[i - 1]![j]! + dp[i]![j - 1]!;
        }
    }

    return dp[m - 1]![n - 1]!;
}

// Console examples
console.log(uniquePaths(3, 7));  // Expected: 28
console.log(uniquePaths(3, 2));  // Expected: 3
console.log(uniquePaths(3, 3));  // Expected: 6
console.log(uniquePaths(1, 5));  // Expected: 1
console.log(uniquePaths(5, 1));  // Expected: 1
console.log(uniquePaths(1, 1));  // Expected: 1
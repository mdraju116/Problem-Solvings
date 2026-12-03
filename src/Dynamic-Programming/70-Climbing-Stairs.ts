/* 

70. Climbing Stairs
You are climbing a staircase. It takes n steps to reach the top.
Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?


Example 1:
Input: n = 2
Output: 2
Explanation: There are two ways to climb to the top.
1. 1 step + 1 step
2. 2 steps

Example 2:
Input: n = 3
Output: 3
Explanation: There are three ways to climb to the top.
1. 1 step + 1 step + 1 step
2. 1 step + 2 steps
3. 2 steps + 1 step
 

Constraints:
1 <= n <= 45




Explanation
Goal: Find the total number of distinct ways to climb a staircase with n steps. Each time, I can climb either 1 step or 2 steps.
Key Approach:
I can solve this problem using Dynamic Programming (Bottom-Up Approach).

I need an array called dp to store the number of ways to reach each step.

At each step, I have two possible ways to arrive:
1. From the previous step: Climb 1 step.
2. From two steps before: Climb 2 steps.
So, I add both values to calculate the total number of ways to reach the current step.
- dp[1] = 1 because there is only one way to climb 1 step.
- dp[2] = 2 because there are two ways to climb 2 steps.
For every step after that, I use this formula:

dp[i] = dp[i - 1] + dp[i - 2]

Finally, return dp[n], which contains the total number of distinct ways to reach the top.
Why use Dynamic Programming?
Dynamic Programming helps us solve this problem by reusing previously calculated results instead of calculating the same possibilities repeatedly.
- Each step depends on the results of the previous two steps.
- We calculate each step only once.
- This avoids unnecessary repeated calculations.
Complexity:
- Time: O(n) — We calculate the result for each step once.
- Space: O(n) — We store the results in an array.

*/


function climbStairs(n: number): number {
    const dp: number[] = Array(n + 1).fill(0);

    dp[1] = 1;
    dp[2] = 2;

    for (let i = 3; i <= n; i++) {
        dp[i] = dp[i - 1]! + dp[i - 2]!;
    }

    return dp[n]!;
}

// Console examples
console.log(climbStairs(2));  // 2
console.log(climbStairs(3));  // 3
console.log(climbStairs(4));  // 5
console.log(climbStairs(5));  // 8
console.log(climbStairs(10)); // 89
console.log(climbStairs(45)); // 1836311903

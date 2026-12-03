/* 


22. Generate Parentheses
Given n pairs of parentheses, write a function to generate all combinations of well-formed parentheses.


Example 1:
Input: n = 3
Output: ["((()))","(()())","(())()","()(())","()()()"]

Example 2:
Input: n = 1
Output: ["()"]
 
Constraints:
1 <= n <= 8


Topics
String
Dynamic Programming
Backtracking
Bracket Sequences




## Explanation
**Goal:** Generate all possible combinations of `n` pairs of parentheses that are properly balanced.

### Key Approach:

I can solve this problem using **Backtracking (Recursion)**.

I need two counters to track the parentheses:

- `open` = number of opening parentheses used.
- `close` = number of closing parentheses used.

At each step, I have two possible choices:

1. **Add `(`:** If `open < n`, I can add an opening parenthesis.
2. **Add `)`:** If `close < open`, I can add a closing parenthesis.

When the current string reaches a length of `2 * n`, all parentheses have been used, so I add the completed string to the result array.

Finally, return the result array.

### Why use Backtracking?

Backtracking explores all valid combinations while avoiding invalid ones.

- We never add more than `n` opening parentheses.
- We never add a closing parenthesis unless there is an unmatched opening parenthesis.

This ensures that every generated combination is valid.

**Complexity:**
- Time: O(4ⁿ / √n) — proportional to the number of valid combinations (Catalan number).
- Space: O(n) auxiliary recursion space, excluding the output array.
*/


function generateParenthesis(n: number): string[] {
    const result: string[] = [];

    function backtrack(current: string, open: number, close: number) {
        if (current.length === 2 * n) {
            result.push(current);
            return;
        }

        if (open < n) {
            backtrack(current + "(", open + 1, close);
        }

        if (close < open) {
            backtrack(current + ")", open, close + 1);
        }
    }

    backtrack("", 0, 0);

    return result;
}

console.log(generateParenthesis(3));
// ["((()))", "(()())", "(())()", "()(())", "()()()"]

console.log(generateParenthesis(1));
// ["()"]

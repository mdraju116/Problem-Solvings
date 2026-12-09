/* 

29. Divide Two Integers
Given two integers dividend and divisor, divide two integers without using multiplication, division, and mod operator.

The integer division should truncate toward zero, which means losing its fractional part. For example, 8.345 would be truncated to 8, and -2.7335 would be truncated to -2.

Return the quotient after dividing dividend by divisor.

Note: Assume we are dealing with an environment that could only store integers within the 32-bit signed integer range: [−231, 231 − 1]. For this problem, if the quotient is strictly greater than 231 - 1, then return 231 - 1, and if the quotient is strictly less than -231, then return -231.

 

Example 1:

Input: dividend = 10, divisor = 3
Output: 3
Explanation: 10/3 = 3.33333.. which is truncated to 3.
Example 2:

Input: dividend = 7, divisor = -3
Output: -2
Explanation: 7/-3 = -2.33333.. which is truncated to -2.
 

Constraints:

-231 <= dividend, divisor <= 231 - 1
divisor != 0
 


##
Problem-29 : Bit Manipulation(29)-Divide Two Integers
Goal: Divide two integers without using multiplication (*), division (/), or modulo (%) operators. The result must be truncated toward zero and stay within the 32-bit signed integer range.

Key Approach:

I can solve this problem using Bit Manipulation (Repeated Doubling).

Instead of subtracting the divisor one by one, I repeatedly double the divisor using bit shifting (<<) to make the process faster.

I need four variables:
- sign = stores whether the final result is positive or negative.
- dividendAbs = absolute value of the dividend.
- divisorAbs = absolute value of the divisor.
- result = stores the quotient.
Steps:
1. Handle the overflow case: -2147483648 / -1 produces 2147483648, which exceeds the maximum 32-bit integer.
2. Determine the sign of the result.
3. Convert both numbers to positive values.
4. While the dividend is greater than or equal to the divisor:
   - Start with temp = divisorAbs and multiple = 1.
   - Double both values using left shift (<<) while the doubled divisor does not exceed the remaining dividend.
   - Subtract the largest possible doubled divisor from the dividend.
   - Add its corresponding multiple to the result.
5. Apply the sign and return the result.
Example: dividend = 10, divisor = 3
Step	Remaining Dividend	Doubled Divisor	Multiple	Result
1	        10	                6	            2	        2
2	        4	                3	            1	        3
3	        1	                -	            -	        3

Final answer: 3

Why use Bit Manipulation?
- Bit shifting doubles a number efficiently.
- It reduces repeated subtraction.
- It handles large numbers faster than subtracting one by one.
Complexity:
- Time: O(log² n) — We repeatedly double the divisor and subtract it.
- Space: O(1) — We use only a few variables.





*/

function divide(dividend: number, divisor: number): number {
    const INT_MAX = 2147483647;
    const INT_MIN = -2147483648;

    if (dividend === INT_MIN && divisor === -1) {
        return INT_MAX;
    }

    const sign = (dividend < 0) !== (divisor < 0) ? -1 : 1;

    let dividendAbs = Math.abs(dividend);
    const divisorAbs = Math.abs(divisor);

    let result = 0;

    while (dividendAbs >= divisorAbs) {
        let temp = divisorAbs;
        let multiple = 1;

        while (dividendAbs >= temp + temp) {
            temp += temp;
            multiple += multiple;
        }

        dividendAbs -= temp;
        result += multiple;
    }

    return sign === -1 ? -result : result;
}

// Console examples
console.log(divide(10, 3));           // 3
console.log(divide(7, -3));           // -2
console.log(divide(-7, 3));           // -2
console.log(divide(-7, -3));          // 2
console.log(divide(0, 1));            // 0
console.log(divide(-2147483648, -1)); // 2147483647
console.log(divide(-2147483648, 1));  // -2147483648
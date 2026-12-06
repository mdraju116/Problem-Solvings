/* 

202. Happy Number

Write an algorithm to determine if a number n is happy.

A happy number is a number defined by the following process:

Starting with any positive integer, replace the number by the sum of the squares of its digits.
Repeat the process until the number equals 1 (where it will stay), or it loops endlessly in a cycle which does not include 1.
Those numbers for which this process ends in 1 are happy.
Return true if n is a happy number, and false if not.

 

Example 1:

Input: n = 19
Output: true
Explanation:
12 + 92 = 82
82 + 22 = 68
62 + 82 = 100
12 + 02 + 02 = 1
Example 2:

Input: n = 2
Output: false
 

Constraints:

1 <= n <= 231 - 1


Problem-6 : Math(202)-Happy Number
Goal: Determine whether a given number n is a happy number.

A happy number is a number that eventually becomes 1 when repeatedly replacing it with the sum of the squares of its digits.

For example, 19 is a happy number:
1² + 9² = 82
8² + 2² = 68
6² + 8² = 100
1² + 0² + 0² = 1


Key Approach:

I can solve this problem using Hash Set (Cycle Detection).

I need a Set called seen to store the numbers that I have already processed.

At each step, I perform the following operations:
1. Check for 1: If n === 1, return true because it is a happy number.
2. Check for a cycle: If n already exists in the seen set, return false because the process has entered an endless cycle.
3. Store the number: Add the current number to the seen set.
4. Calculate the sum: Find the sum of the squares of its digits and update n.
To calculate the sum of squared digits:
- Use n % 10 to extract the last digit.
- Square the digit and add it to the sum.
- Use Math.floor(n / 10) to remove the last digit.
- Repeat until n becomes 0.
Finally, repeat the process until the number becomes 1 or a cycle is detected.

Why use Hash Set?
- A Set helps us track previously visited numbers.
- If a number repeats, we know the process has entered a cycle.
- It avoids infinite loops.
- Checking and inserting values in a Set takes O(1) average time.
Complexity:
- Time: O(log n) per digit-square calculation, with additional iterations until reaching 1 or detecting a cycle.
- Space: O(k) — We store the distinct numbers visited, where k is the number of iterations.

*/


function isHappy(n: number): boolean {
    const seen = new Set<number>();

    while (n !== 1 && !seen.has(n)) {
        seen.add(n);

        let sum = 0;

        while (n > 0) {
            const digit = n % 10;
            sum += digit * digit;
            n = Math.floor(n / 10);
        }

        n = sum;
    }

    return n === 1;
}

// Console examples
console.log(isHappy(19));  // true
console.log(isHappy(2));   // false
console.log(isHappy(1));   // true
console.log(isHappy(7));   // true
console.log(isHappy(10));  // true
console.log(isHappy(20));  // false

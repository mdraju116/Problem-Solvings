/* 


8. String to Integer (atoi)
Implement the myAtoi(string s) function, which converts a string to a 32-bit signed integer.

The algorithm for myAtoi(string s) is as follows:

Whitespace: Ignore any leading whitespace (" ").
Signedness: Determine the sign by checking if the next character is '-' or '+', assuming positivity if neither present.
Conversion: Read the integer by skipping leading zeros until a non-digit character is encountered or the end of the string is reached. If no digits were read, then the result is 0.
Rounding: If the integer is out of the 32-bit signed integer range [-231, 231 - 1], then round the integer to remain in the range. Specifically, integers less than -231 should be rounded to -231, and integers greater than 231 - 1 should be rounded to 231 - 1.
Return the integer as the final result.

Note:​​​​​​​ You must not use any built-in library function that converts a string to a number (for example, atoi, stoi, Integer.parseInt, int(), parseInt, Number()). Perform the conversion manually.

 

Example 1:

Input: s = "42"

Output: 42

Explanation:

The underlined characters are what is read in and the caret is the current reader position.
Step 1: "42" (no characters read because there is no leading whitespace)
         ^
Step 2: "42" (no characters read because there is neither a '-' nor '+')
         ^
Step 3: "42" ("42" is read in)
           ^
Example 2:

Input: s = " -042"

Output: -42

Explanation:

Step 1: "   -042" (leading whitespace is read and ignored)
            ^
Step 2: "   -042" ('-' is read, so the result should be negative)
             ^
Step 3: "   -042" ("042" is read in, leading zeros ignored in the result)
               ^
Example 3:

Input: s = "1337c0d3"

Output: 1337

Explanation:

Step 1: "1337c0d3" (no characters read because there is no leading whitespace)
         ^
Step 2: "1337c0d3" (no characters read because there is neither a '-' nor '+')
         ^
Step 3: "1337c0d3" ("1337" is read in; reading stops because the next character is a non-digit)
             ^
Example 4:

Input: s = "0-1"

Output: 0

Explanation:

Step 1: "0-1" (no characters read because there is no leading whitespace)
         ^
Step 2: "0-1" (no characters read because there is neither a '-' nor '+')
         ^
Step 3: "0-1" ("0" is read in; reading stops because the next character is a non-digit)
          ^
Example 5:

Input: s = "words and 987"

Output: 0

Explanation:

Reading stops at the first non-digit character 'w'.

 

Constraints:

0 <= s.length <= 200
s consists of English letters (lower-case and upper-case), digits (0 - 9), ' ', '+', '-', and '.'.



Problem-7 : String(8)-String to Integer (atoi)
Goal: Convert a given string s into a 32-bit signed integer without using built-in number conversion functions.

The result must stay within the range:
- Minimum: -2147483648
- Maximum: 2147483647
Key Approach:

I can solve this problem using String Traversal and Math.

I need three variables:
- i = Tracks the current character's index.
- sign = Stores whether the number is positive (1) or negative (-1).
- result = Stores the converted integer.
At each step, I perform the following operations:
1. Skip whitespace: Ignore all leading spaces.
2. Determine the sign: Check whether the next character is - or +. If neither exists, assume positive.
3. Convert digits: Read characters one by one until a non-digit character is encountered.
4. Build the number: Multiply the current result by 10 and add the current digit.
To convert a character into a digit, I use:
s.charCodeAt(i) - 48


Before adding each digit, I check whether the result would exceed the 32-bit integer limits. If it does, return the maximum or minimum allowed value depending on the sign.

Finally, return result * sign.

Why use String Traversal?
- We can process each character individually without using built-in number conversion functions.
- We can stop immediately when a non-digit character is encountered.
- We can handle whitespace, signs, leading zeros, and integer overflow.
- We only need a single pass through the string.
Complexity:
- Time: O(n) — We traverse the string at most once.
- Space: O(1) — We use only a few variables.

*/


function myAtoi(s: string): number {
    let i = 0;
    let sign = 1;
    let result = 0;

    const INT_MAX = 2147483647;
    const INT_MIN = -2147483648;

    // Skip leading whitespace
    while (s[i] === " ") {
        i++;
    }

    // Determine sign
    if (s[i] === "-") {
        sign = -1;
        i++;
    } else if (s[i] === "+") {
        i++;
    }

    // Convert digits
    while (i < s.length) {
        const charCode = s.charCodeAt(i);

        // Stop if the character is not a digit
        if (charCode < 48 || charCode > 57) {
            break;
        }

        const digit = charCode - 48;

        // Check for 32-bit integer overflow
        if (result > Math.floor((INT_MAX - digit) / 10)) {
            return sign === 1 ? INT_MAX : INT_MIN;
        }

        result = result * 10 + digit;
        i++;
    }

    return result * sign;
}

// Console examples
console.log(myAtoi("42"));                  // 42
console.log(myAtoi(" -042"));               // -42
console.log(myAtoi("1337c0d3"));             // 1337
console.log(myAtoi("0-1"));                  // 0
console.log(myAtoi("words and 987"));        // 0
console.log(myAtoi("2147483648"));           // 2147483647
console.log(myAtoi("-2147483649"));          // -2147483648
console.log(myAtoi("   +00123"));            // 123
console.log(myAtoi(""));                     // 0

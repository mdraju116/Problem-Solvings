/* 

67. Add Binary
Given two binary strings a and b, return their sum as a binary string.

 

Example 1:

Input: a = "11", b = "1"
Output: "100"
Example 2:

Input: a = "1010", b = "1011"
Output: "10101"
 

Constraints:

1 <= a.length, b.length <= 104
a and b consist only of '0' or '1' characters.
Each string does not contain leading zeros except for the zero itself.




Problem-67 : Math(67)-Add Binary
Goal: Add two binary strings and return their sum as a binary string.

Key Approach:

I can solve this problem using Binary Addition with Two Pointers.

Instead of converting binary strings into decimal numbers, I can add the binary digits directly from right to left.

I need three variables:
- i = points to the last character of string a.
- j = points to the last character of string b.
- carry = stores the carry from the previous addition.
Steps:
1. Start from the last digit of both strings.
2. Add the current digits and the carry.
3. Calculate the current binary digit using % 2.
4. Calculate the new carry using Math.floor(sum / 2).
5. Move both pointers one position to the left.
6. Continue until both strings are processed and no carry remains.
Formulas:
sum = digitA + digitB + carry;

currentDigit = sum % 2;

carry = Math.floor(sum / 2);


Example: a = "11", b = "1"
Step	Digit A	Digit B	Carry	Sum	Result Digit	New Carry
1	    1	    1	    0	    2	        0	        1
2	    1	    0	    1	    2	        0	        1
3	    0	    0	    1	    1	        1	        0

We get the digits in reverse order: 001.

Reverse them to get 100.

Why use this approach?
- We don't need to convert binary strings into JavaScript numbers.
- It handles very large binary strings safely.
- Each digit is processed only once.
Complexity:
- Time: O(max(n, m)) — We traverse both strings.
- Space: O(max(n, m)) — We store the resulting binary string.



*/

function addBinary(a: string, b: string): string {
    let i = a.length - 1;
    let j = b.length - 1;

    let carry = 0;
    let result = "";

    while (i >= 0 || j >= 0 || carry > 0) {
        const digitA = i >= 0 ? Number(a[i]) : 0;
        const digitB = j >= 0 ? Number(b[j]) : 0;

        const sum = digitA + digitB + carry;

        const currentDigit = sum % 2;
        carry = Math.floor(sum / 2);

        result += currentDigit;

        i--;
        j--;
    }

    return result.split("").reverse().join("");
}

// Console examples
console.log(addBinary("11", "1"));       // "100"
console.log(addBinary("1010", "1011")); // "10101"
console.log(addBinary("0", "0"));       // "0"
console.log(addBinary("1", "1"));       // "10"
console.log(addBinary("111", "111"));   // "1110"
console.log(addBinary("101", "1"));     // "110"
/* 
171. Excel Sheet Column Number
Given a string columnTitle that represents the column title as appears in an Excel sheet, return its corresponding column number.

For example:

A -> 1
B -> 2
C -> 3
...
Z -> 26
AA -> 27
AB -> 28 
...
 

Example 1:

Input: columnTitle = "A"
Output: 1
Example 2:

Input: columnTitle = "AB"
Output: 28
Example 3:

Input: columnTitle = "ZY"
Output: 701
 

Constraints:

1 <= columnTitle.length <= 7
columnTitle consists only of uppercase English letters.
columnTitle is in the range ["A", "FXSHRXW"].



Problem-9 : Math(171)-Excel Sheet Column Number
Goal: Convert a given Excel column title into its corresponding column number.

For example:
- A → 1
- Z → 26
- AA → 27
- AB → 28
- ZY → 701
Key Approach:

I can solve this problem using Math (Base-26 Conversion).

Excel column titles follow a 26-letter system where A = 1, B = 2, ..., Z = 26.

I need a variable called result to store the calculated column number.

I traverse the string from left to right and perform the following operations:
1. Convert character to number: Use charCodeAt(i) - 64 to convert each uppercase letter into its corresponding value (A = 1, B = 2, ..., Z = 26).
2. Multiply by 26: Multiply the current result by 26 to shift the previous value to the next position.
3. Add current value: Add the current character's numeric value to the result.
For each character, I use this formula:
result = result * 26 + (columnTitle.charCodeAt(i) - 64);


Finally, return result, which contains the corresponding Excel column number.

Why use Math?
- Each new character represents the next position in a base-26 number system.
- Multiplying by 26 shifts the previous result to the next position.
- Adding the current character's value builds the final column number.
- We can solve the problem with a single traversal.
Complexity:
- Time: O(n) — We traverse each character once.
- Space: O(1) — We use only one variable.
*/


function titleToNumber(columnTitle: string): number {
    let result = 0;

    for (let i = 0; i < columnTitle.length; i++) {
        const value = columnTitle.charCodeAt(i) - 64;

        result = result * 26 + value;
    }

    return result;
}

// Console examples
console.log(titleToNumber("A"));       // 1
console.log(titleToNumber("Z"));       // 26
console.log(titleToNumber("AA"));      // 27
console.log(titleToNumber("AB"));      // 28
console.log(titleToNumber("ZY"));      // 701
console.log(titleToNumber("FXSHRXW")); // 2147483647

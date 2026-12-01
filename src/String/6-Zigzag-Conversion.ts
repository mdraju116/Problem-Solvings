/* 

6. Zigzag Conversion
The string "PAYPALISHIRING" is written in a zigzag pattern on a given number of rows like this:
(you may want to display this pattern in a fixed font for better legibility)

P   A   H   N
A P L S I I G
Y   I   R
And then read line by line: "PAHNAPLSIIGYIR"

Write the code that will take a string and make this conversion given a number of rows:
string convert(string s, int numRows);
 

Example 1:
Input: s = "PAYPALISHIRING", numRows = 3
Output: "PAHNAPLSIIGYIR"

Example 2:
Input: s = "PAYPALISHIRING", numRows = 4
Output: "PINALSIGYAHRPI"
Explanation:
P     I    N
A   L S  I G
Y A   H R
P     I

Example 3:
Input: s = "A", numRows = 1
Output: "A"
 

Constraints:

1 <= s.length <= 1000
s consists of English letters (lower-case and upper-case), ',' and '.'.
1 <= numRows <= 1000

Topics
String


##Explanation

Goal: Arrange the characters of a string in a zigzag pattern across the given number of rows, then read the characters row by row to create the converted string.

Key Approach:
I can use an Array of Strings to represent the rows.
If numRows === 1 or numRows >= s.length, return the original string because no zigzag conversion is needed.
Create an array to store characters for each row.

Initialize:
currentRow = 0 — tracks the current row.
goingDown = false — tracks the movement direction.
Iterate through each character:
Add the character to the current row.
If we reach the top or bottom row, reverse the direction.
Move to the next row according to the current direction.
Join all rows to get the final converted string.

Why use this approach?
Instead of physically creating a zigzag matrix, I can directly place each character into its corresponding row. This makes the solution simpler and more efficient.

Complexity:
Time: O(n)
Space: O(n)


*/


function convert(s: string, numRows: number): string {
    if (numRows === 1 || numRows >= s.length) {
        return s;
    }

    const rows: string[] = new Array(numRows).fill("");

    let currentRow = 0;
    let goingDown = false;

    for (const char of s) {
        rows[currentRow] += char;

        if (currentRow === 0 || currentRow === numRows - 1) {
            goingDown = !goingDown;
        }

        currentRow += goingDown ? 1 : -1;
    }

    return rows.join("");
}

console.log(convert("PAYPALISHIRING", 3)); // "PAHNAPLSIIGYIR"
console.log(convert("PAYPALISHIRING", 4)); // "PINALSIGYAHRPI"
console.log(convert("A", 1));              // "A"

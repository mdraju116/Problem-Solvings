/* 


168. Excel Sheet Column Title

Given an integer columnNumber, return its corresponding column title as it appears in an Excel sheet.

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

Input: columnNumber = 1
Output: "A"
Example 2:

Input: columnNumber = 28
Output: "AB"
Example 3:

Input: columnNumber = 701
Output: "ZY"
 

Constraints:

1 <= columnNumber <= 231 - 1

Problem-5 : Math(168)-Excel Sheet Column Title
Goal: Convert a given positive integer columnNumber into its corresponding Excel column title.

For example:
- 1 → A
- 26 → Z
- 27 → AA
- 28 → AB
- 701 → ZY
Key Approach:

I can solve this problem using Math (Modulo and Division).

Excel column titles follow a 26-letter system, but unlike a normal base-26 system, there is no zero digit. The letters represent values from 1 to 26.

I need a variable called result to store the generated column title.

At each step, I perform the following operations:
1. Adjust the number: Subtract 1 from columnNumber because Excel columns start from 1 instead of 0.
2. Find the remainder: Use modulo (% 26) to get the corresponding character index.
3. Convert to a character: Add the remainder to the ASCII value of A using String.fromCharCode().
4. Update the number: Divide columnNumber by 26 using Math.floor().
I repeat these steps until columnNumber becomes 0.

Since we generate characters from right to left, I reverse the result at the end.

Why use Math?
- Modulo helps us find the current character.
- Division helps us move to the next position.
- Subtracting 1 handles Excel's 1-based numbering system.
- This avoids unnecessary loops through the alphabet.
Complexity:
- Time: O(log₂₆ n) — We divide the number by 26 in each iteration.
- Space: O(log₂₆ n) — We store the generated characters in the result string.

*/

function convertToTitle(columnNumber: number): string {
    let result = "";

    while (columnNumber > 0) {
        columnNumber--;

        const remainder = columnNumber % 26;

        result += String.fromCharCode(65 + remainder);

        columnNumber = Math.floor(columnNumber / 26);
    }

    return result.split("").reverse().join("");
}

// Console examples
console.log(convertToTitle(1));   // A
console.log(convertToTitle(26));  // Z
console.log(convertToTitle(27));  // AA
console.log(convertToTitle(28));  // AB
console.log(convertToTitle(701)); // ZY
console.log(convertToTitle(52));  // AZ

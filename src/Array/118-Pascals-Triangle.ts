/* 

118. Pascal's Triangle

You are given an integer numRows.
Return the first numRows of Pascal's triangle.

In Pascal's triangle, each number is the sum of the two numbers directly above it and the first 
and last number on each row must be equal to 1, as shown below:


Example 1:
Input: numRows = 5
Output: [[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]]

Example 2:
Input: numRows = 1
Output: [[1]]
 

Constraints:
1 <= numRows <= 30


Topics
Array
Dynamic Programming


*/


function generate(numRows: number): number[][] {
    const triangle: number[][] = [];

    for (let i = 0; i < numRows; i++) {
        const row: number[] = [1];

        for (let j = 1; j < i; j++) {
            const previousRow = triangle[i - 1]!;
            row.push(previousRow[j - 1]! + previousRow[j]!);
        }

        if (i > 0) {
            row.push(1);
        }

        triangle.push(row);
    }

    return triangle;
}

console.log(generate(5));
// [[1], [1,1], [1,2,1], [1,3,3,1], [1,4,6,4,1]]

console.log(generate(1));
// [[1]]

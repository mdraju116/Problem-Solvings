/* 


5. Longest Palindromic Substring
Given a string s, return the longest palindromic substring in s.

 

Example 1:

Input: s = "babad"
Output: "bab"
Explanation: "aba" is also a valid answer.
Example 2:

Input: s = "cbbd"
Output: "bb"
 

Constraints:

1 <= s.length <= 1000
s consist of only digits and English letters.


Problem-8 : Two Pointers(5)-Longest Palindromic Substring
Goal: Find the longest substring in a given string s that reads the same forward and backward.

For example:
- "babad" → "bab" or "aba"
- "cbbd" → "bb"
Key Approach:

I can solve this problem using Two Pointers (Expand Around Center).

A palindrome expands equally around its center. Every palindrome has either:
1. Odd-length center: A single character, such as "aba".
2. Even-length center: Two characters, such as "abba".
I need two pointers to expand outward from each possible center:
- left = Tracks the left position.
- right = Tracks the right position.
I also need two variables to track the longest palindrome:
- start = Starting index of the longest palindrome.
- maxLength = Length of the longest palindrome found.
For each position in the string, I perform the following operations:
1. Expand around the current character (odd-length palindrome).
2. Expand around the current character and the next character (even-length palindrome).
3. While both characters match, move left backward and right forward.
4. Update start and maxLength if a longer palindrome is found.
Finally, return the longest substring using s.substring(start, start + maxLength).

Why use Two Pointers?
- Every palindrome has a center, so we can expand outward to find it.
- We check both odd-length and even-length palindromes.
- We avoid generating and checking every possible substring.
- Each center requires at most O(n) comparisons.
Complexity:
- Time: O(n²) — We check each possible center and expand outward.
- Space: O(1) auxiliary space — We use only a few variables.



*/


function longestPalindrome(s: string): string {
    let start = 0;
    let maxLength = 0;

    function expandAroundCenter(left: number, right: number): void {
        while (
            left >= 0 &&
            right < s.length &&
            s[left] === s[right]
        ) {
            left--;
            right++;
        }

        const currentLength = right - left - 1;

        if (currentLength > maxLength) {
            maxLength = currentLength;
            start = left + 1;
        }
    }

    for (let i = 0; i < s.length; i++) {
        // Odd-length palindrome
        expandAroundCenter(i, i);

        // Even-length palindrome
        expandAroundCenter(i, i + 1);
    }

    return s.substring(start, start + maxLength);
}

// Console examples
console.log(longestPalindrome("babad")); // "bab" or "aba"
console.log(longestPalindrome("cbbd"));  // "bb"
console.log(longestPalindrome("a"));     // "a"
console.log(longestPalindrome("racecar")); // "racecar"
console.log(longestPalindrome("abba"));  // "abba"
console.log(longestPalindrome("abc"));   // "a"

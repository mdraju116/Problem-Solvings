/* 

2. Add Two Numbers
You are given two non-empty linked lists representing two non-negative integers. The digits are stored in reverse order, and each of their nodes contains a single digit. Add the two numbers and return the sum as a linked list.

You may assume the two numbers do not contain any leading zero, except the number 0 itself.

 

Example 1:


Input: l1 = [2,4,3], l2 = [5,6,4]
Output: [7,0,8]
Explanation: 342 + 465 = 807.
Example 2:

Input: l1 = [0], l2 = [0]
Output: [0]
Example 3:

Input: l1 = [9,9,9,9,9,9,9], l2 = [9,9,9,9]
Output: [8,9,9,9,0,0,0,1]
 

Constraints:

The number of nodes in each linked list is in the range [1, 100].
0 <= Node.val <= 9
It is guaranteed that the list represents a number that does not have leading zeros.


##
Problem-2 : Linked List(2)-Add Two Numbers
Goal: Add two numbers represented by linked lists and return the sum as a new linked list.

The digits are stored in reverse order, so we start adding from the head of each linked list.

Key Approach:

I can solve this problem using Linked List Traversal with Carry.

I need four variables:
- l1 = pointer to the current node of the first linked list.
- l2 = pointer to the current node of the second linked list.
- carry = stores the carry from the previous addition.
- dummy = a dummy node that helps us build the result linked list easily.
- current = pointer to the last node of the result linked list.
Steps:
1. Initialize carry = 0.
2. Traverse both linked lists while either list has nodes or a carry remains.
3. Get the current digit from each list. If a list has ended, use 0.
4. Add both digits and the carry.
5. Calculate the current digit and new carry.
sum = digit1 + digit2 + carry;

digit = sum % 10;

carry = Math.floor(sum / 10);


6. Create a new node with the calculated digit and attach it to the result linked list.
7. Move the pointers to the next nodes.
8. Finally, return dummy.next.
Example:
l1 = 2 → 4 → 3
l2 = 5 → 6 → 4


Step	Digit 1	Digit 2	Carry	Sum	Result Digit
1	2	5	0	7	7
2	4	6	0	10	0
3	3	4	1	8	8

Final linked list:
7 → 0 → 8


It represents 807 because the digits are stored in reverse order.

Why use Linked List Traversal with Carry?
- We can add digits directly without converting the linked lists into numbers.
- Carry handles sums greater than 9.
- We can handle linked lists of different lengths.
- We can build the result in one traversal.
Complexity:
- Time: O(max(n, m)) — We traverse both linked lists.
- Space: O(max(n, m)) — We create a new linked list for the result.

*/

/**
 * Definition for singly-linked list.
 * class ListNode {
 *     val: number
 *     next: ListNode | null
 *     constructor(val?: number, next?: ListNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.next = (next===undefined ? null : next)
 *     }
 * }
 */

class ListNode {
    val: number;
    next: ListNode | null;

    constructor(val = 0, next: ListNode | null = null) {
        this.val = val;
        this.next = next;
    }
}

function addTwoNumbers(
    l1: ListNode | null,
    l2: ListNode | null
): ListNode | null {

    const dummy = new ListNode(0);
    let current = dummy;

    let carry = 0;

    while (l1 !== null || l2 !== null || carry > 0) {
        const digit1 = l1 !== null ? l1.val : 0;
        const digit2 = l2 !== null ? l2.val : 0;

        const sum = digit1 + digit2 + carry;

        const digit = sum % 10;
        carry = Math.floor(sum / 10);

        current.next = new ListNode(digit);

        current = current.next;

        if (l1 !== null) {
            l1 = l1.next;
        }

        if (l2 !== null) {
            l2 = l2.next;
        }
    }

    return dummy.next;
}

// Example 1
const l1 = new ListNode(2, new ListNode(4, new ListNode(3)));
const l2 = new ListNode(5, new ListNode(6, new ListNode(4)));

console.log(addTwoNumbers(l1, l2));
// Output: [7, 0, 8]


// Example 2
const l3 = new ListNode(0);
const l4 = new ListNode(0);

console.log(addTwoNumbers(l3, l4));
// Output: [0]


// Example 3
const l5 = new ListNode(
    9, new ListNode(
        9, new ListNode(
            9, new ListNode(
                9, new ListNode(
                    9, new ListNode(
                        9, new ListNode(9)
                    )
                )
            )
        )
    )
);

const l6 = new ListNode(
    9, new ListNode(
        9, new ListNode(
            9, new ListNode(9)
        )
    )
);

console.log(addTwoNumbers(l5, l6));
// Output: [8, 9, 9, 9, 0, 0, 0, 1]
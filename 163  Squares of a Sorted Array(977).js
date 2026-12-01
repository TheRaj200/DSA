// 977. Squares of a Sorted Array
// Given an integer array nums sorted in non-decreasing order, return an array of the squares of each number sorted in non-decreasing order.

 

// Example 1:

// Input: nums = [-4,-1,0,3,10]
// Output: [0,1,9,16,100]
// Explanation: After squaring, the array becomes [16,1,0,9,100].
// After sorting, it becomes [0,1,9,16,100].
// Example 2:

// Input: nums = [-7,-3,2,3,11]
// Output: [4,9,9,49,121]
 

// Constraints:

// 1 <= nums.length <= 104
// -104 <= nums[i] <= 104
// nums is sorted in non-decreasing order.


var sortedSquares = function(nums) {
    let n = [];
    let p = [];

    for (let i = 0; i < nums.length; i++) {
        if (nums[i] >= 0) {
            p.push(nums[i] * nums[i]);
        } else {
            n.push(nums[i] * nums[i]);
        }
    }

    n.reverse(); 

    if (n.length === 0) return p;
    if (p.length === 0) return n;

    let ns = n.length;
    let ps = p.length;
    let i = 0, j = 0, size = [];

    while (i < ps && j < ns) {
        if (p[i] <= n[j]) {
            size.push(p[i]);
            i++;
        } else {
            size.push(n[j]);
            j++;
        }
    }

    while (i < ps) {
        size.push(p[i]);
        i++;
    }
    while (j < ns) {
        size.push(n[j]);
        j++;
    }

    return size;
};
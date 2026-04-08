// 1. Two Sum
// Category: Easy
/* The Task
Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.
You may assume that each input would have exactly one solution, and you may not use the same element twice.
You can return the answer in any order.
*/

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
    let map = {};
    let result = 0;
    for(let i = 0; i < nums.length; i++){
        result = target - nums[i];
        if(map[result] !== undefined){
            return [map[result], i]; 
        }
        map[nums[i]] = i;
    }
};

// 9. Palindrome Number
// Category: Easy
/* The Task
Given an integer x, return true if x is a palindrome, and false otherwise.
*/

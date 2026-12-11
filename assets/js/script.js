// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.

// Example:
// Input: "javascript"
// Output: "tpircsavaj"

let reverse = function (str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
};

console.log(reverse("javascript"));

// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.

// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false

let palindrome = function (str) {
  let n = str.length - 1;
  for (let i = 0; i < str.length / 2; i++) {
    if (str[i] !== str[n]) {
      return false;
    }
    n--;
  }
  return true;
};

console.log(palindrome("madam"));
console.log(palindrome("hello"));

// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.

// Example:
// Input: [1, 5, 3, 9, 2]
// Output: 9

let maxNumber = function (arr) {
  let max = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
};

console.log(maxNumber([1, 5, 3, 9, 2]));

// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).

// Example:
// Input: 5
// Output: 120

let factorial = function (num) {
  let fac = 1;
  for (let i = num; i > 0; i--) {
    fac = fac * i;
  }
  return fac;
};

console.log(factorial(5));

// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. The function should return true if the number is prime and false otherwise.

// Example:
// Input: 7
// Output: true
// Input: 10
// Output: false (because it's divisible by 2 and 5)

let prime = function (num) {
  if (num <= 1) {
    return false;
  }
  for (let i = num - 1; i > 1; i--) {
    if (num % i === 0) {
      return false;
    }
  }
  return true;
};
console.log(prime(7));
console.log(prime(10));

// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).

// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]

let removeDublication = function (arr) {
  let newArray = [];
  let index = 0;
  for (let i = 0; i < arr.length; i++) {
    let exists = false;
    for (let j = 0; j < newArray.length; j++) {
      if (newArray[j] === arr[i]) {
        exists = true;
        break;
      }
    }
    if (exists === false) {
      newArray[index] = arr[i];
      index++;
    }
  }
  return newArray;
};

console.log(removeDublication([1, 2, 2, 3, 4, 4, 5]));

// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.

// Example:
// Input: An array containing all numbers from 1 to 100 except for the number 55.
// Output: 55

let missingNumber = function (arr) {
  let n = 100;
  let expectedSum = (n * (n + 1)) / 2;
  let actualSum = 0;
  for (let i = 0; i < arr.length; i++) {
    actualSum += arr[i];
  }
  return expectedSum - actualSum;
};
let arr100 = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
  23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41,
  42, 43, 44, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61,
  62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80,
  81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99,
  100,
];

console.log(missingNumber(arr100));

// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.

// Example:
// Input: "hello world from javascript"
// Output: "Hello World From Javascript"

let capitalize = function (str) {
  let result = "";
  for (let i = 0; i < str.length; i++) {
    if (str[i - 1] === " " || i === 0) {
      result += str[i].toUpperCase();
    } else {
      result += str[i];
    }
  }
  return result;
};
console.log(capitalize("hello world from javascript"));

// 9. Anagram Check
// Problem: Write a function to check if two strings are anagrams of each other (contain the same characters with the same frequency).

// Example:
// Input: "listen", "silent"
// Output: true
// Input: "hello", "world"
// Output: false

let anagramCheck = function (str1, str2) {
  if (str1.length !== str2.length) {
    return false;
  }
  let count = {};
  for (let i = 0; i < str1.length; i++) {
    let char = str1[i];
    if (count[char]) {
      count[char]++;
    } else {
      count[char] = 1;
    }
  }
  for (let j = 0; j < str2.length; j++) {
    let char2 = str2[j];
    if (!count[char2]) {
      return false;
    } else {
      count[char2]--;
    }
  }
  return true;
};

console.log(anagramCheck("listen", "silent"));
console.log(anagramCheck("hello", "world"));

// 10. Chunk an Array
// Problem: Write a function that takes an array and a size number, and splits the array into subarrays of the specified size.

// Example:
// Input: [1, 2, 3, 4, 5, 6, 7], 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]

let chunkAnArray = function (arr, size) {
  let result = [];
  let resultIndex = 0;
  for (let i = 0; i < arr.length; i += size) {
    let chunk = [];
    let index = 0;
    for (let j = i; j < i + size && j < arr.length; j++) {
      chunk[index] = arr[j];
      index++;
    }
    result[resultIndex] = chunk;
    resultIndex++;
  }
  return result;
};

console.log(chunkAnArray([1, 2, 3, 4, 5, 6, 7], 3));

// 11. Find a Pair of Numbers that Sum to a Target Value
// Problem: Write a function that takes an array of numbers and a target number, and returns the first pair of numbers from the array that sum up to the target.

// Example:
// Input: [10, 5, 2, 7, 8, 3], 10
// Output: [2, 8]

let findAPair = function (arr, target) {
  let result = [];
  let index = 0;
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++)
      if (arr[i] + arr[j] === target) {
        result[index] = arr[i];
        result[index + 1] = arr[j];
        return result;
      }
  }
  return "There is no pair";
};

console.log(findAPair([10, 5, 2, 7, 8, 3], 10));

// 12. Rotate an Array to the Left
// Problem: Write a function that takes an array and a number n, and rotates the array elements to the left by n positions.

// Example:
// Input: [1, 2, 3, 4, 5], 2
// Output: [3, 4, 5, 1, 2]

let rotate = function (arr, n) {
  let result = [];
  let index = 0;
  if (n <= arr.length) {
    for (let i = n; i < arr.length; i++) {
      result[index] = arr[i];
      index++;
    }
    for (let j = 0; j < n; j++) {
      result[index] = arr[j];
      index++;
    }
    return result;
  } else {
    return `Enter a number less than ${arr.length}`;
  }
};

console.log(rotate([1, 2, 3, 4, 5], 2));

// 13. Find the Intersection of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing only the elements that are common to both arrays (the intersection).

// Example:
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]

let intersection = function (arr1, arr2) {
  let result = [];
  let index = 0;
  for (let i = 0; i < arr1.length; i++) {
    for (let j = 0; j < arr2.length; j++) {
      if (arr1[i] === arr2[j]) {
        result[index] = arr1[i];
        index++;
        break;
      }
    }
  }
  return result;
};

console.log(intersection([1, 2, 3, 4], [3, 4, 3, 6]));

// 14. Count Character Frequency in a String
// Problem: Write a function that takes a string and returns an object representing a frequency map, where each key is a character and its value is the number of times it appears.

// Example:
// Input: "hello"
// Output: { h: 1, e: 1, l: 2, o: 1 }

let charFrequency = function (str) {
  let freq = {};
  for (let i = 0; i < str.length; i++) {
    let char = str[i];
    if (freq[char]) {
      freq[char]++;
    } else {
      freq[char] = 1;
    }
  }
  return freq;
};

console.log(charFrequency("hello"));

// 15. Flatten a Nested Array
// Problem: Write a function that flattens a nested array (an array containing elements that may themselves be arrays) into a single, flat array.

// Example:
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]

let flatten = function (arr) {
  let result = [];
  let index = 0;
  function helper(current) {
    for (let i = 0; i < current.length; i++) {
      let item = current[i];
      if (typeof item === "object" && item !== null) {
        helper(item);
      } else {
        result[index] = item;
        index++;
      }
    }
  }
  helper(arr);
  return result;
};

console.log(flatten([1, [2, 3], [4, [5, 6]]]));

// 16. Find the Longest Word in a Sentence
// Problem: Write a function that takes a sentence and returns the longest word in it. If there are multiple words with the same maximum length, return the first one that appears.

// Example:
// Input: "The quick brown fox jumped over the lazy dog"
// Output: "jumped"

let longestSentence = function (sentence) {
  let result = [];
  let index = 0;
  let word = "";
  for (let i = 0; i < sentence.length; i++) {
    if (sentence[i] !== " ") {
      word += sentence[i];
    } else {
      result[index] = word;
      index++;
      word = "";
    }
  }
  if (word.length > 0) {
    result[index] = word;
    index++;
    word = "";
  }
  let maxLength = 0;
  let longestWord = "";
  for (let j = 0; j < result.length; j++) {
    if (result[j].length > maxLength) {
      maxLength = result[j].length;
      longestWord = result[j];
    }
  }
  return longestWord;
};

console.log(longestSentence("The quick brown fox jumped over the lazy dog"));

// 17. Find the Most Frequent Element in an Array
// Problem: Write a function that takes an array of numbers or strings and returns the most frequently occurring element.

// Example:
// Input: [1, 2, 3, 2, 2, 4, 5, 2]
// Output: 2
// Input: ['a', 'b', 'c', 'a', 'b', 'a']
// Output: 'a'

let mostFreq = function (arr) {
  let maxCount = 0;
  let mostFreqElement;
  for (let i = 0; i < arr.length; i++) {
    let currentCount = 0;
    for (let j = 0; j < arr.length; j++) {
      if (arr[i] === arr[j]) {
        currentCount++;
      }
    }
    if (currentCount > maxCount) {
      maxCount = currentCount;
      mostFreqElement = arr[i];
    }
  }
  return mostFreqElement;
};

console.log(mostFreq([1, 2, 3, 2, 2, 4, 5, 2]));
console.log(mostFreq(["a", "b", "c", "a", "b", "a"]));

// 18. Sort an Array of Objects by a Property
// Problem: You have an array of objects, where each object represents a person with a name and age. Write a function to sort the array by age in ascending order (from youngest to oldest) without using Array.prototype.sort.

// Example:
// Input: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
// Output: [{ name: "Bob", age: 25 }, { name: "Alice", age: 30 }, { name: "Charlie", age: 35 }]
// Solution: (Using Bubble Sort algorithm)

let bubbleSortByAge = function (arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - 1 - i; j++) {
      if (arr[j].age > arr[j + 1].age) {
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  return arr;
};

console.log(
  bubbleSortByAge([
    { name: "Alice", age: 30 },
    { name: "Bob", age: 25 },
    { name: "Charlie", age: 35 },
  ]),
);

// 19. Find the First Non-Repeating Character
// Problem: Write a function that takes a string and finds the first character that does not repeat.

// Example:
// Input: "swiss"
// Output: "w"
// Input: "aabbcc"
// Output: null (or a suitable message)

let firstNonRepeating = function (str) {
  for (let i = 0; i < str.length; i++) {
    let count = 0;

    for (let j = 0; j < str.length; j++) {
      if (str[j] === str[i]) {
        count++;
      }
    }

    if (count === 1) {
      return str[i];
    }
  }

  return null;
};

console.log(firstNonRepeating("swiss"));
console.log(firstNonRepeating("aabbcc"));

// 20. Symmetric Difference of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing the elements that are present in one of the arrays, but not in both.

// Example:
// Input: [1, 2, 3], [3, 4, 5]
// Output: [1, 2, 4, 5]

let symDiff = function (arr1, arr2) {
  let result = [];
  let index = 0;
  for (let i = 0; i < arr1.length; i++) {
    let found = false;
    for (let j = 0; j < arr2.length; j++) {
      if (arr1[i] === arr2[j]) {
        found = true;
      }
    }
    if (found === false) {
      result[index] = arr1[i];
      index++;
    }
  }
  for (let i = 0; i < arr2.length; i++) {
    let found = false;
    for (let j = 0; j < arr1.length; j++) {
      if (arr2[i] === arr1[j]) {
        found = true;
      }
    }
    if (found === false) {
      result[index] = arr2[i];
      index++;
    }
  }
  return result;
};

console.log(symDiff([1, 2, 3], [3, 4, 5]));

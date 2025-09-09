# README

## 1. Difference between `var`, `let`, and `const`

- **var** > Function/global scope, can be re-declared & updated.
- **let** > Block scope, can be updated but not re-declared.
- **const** > Block scope, cannot be updated or re-declared.

---

## 2. Difference between `map()`, `forEach()`, and `filter()`

- **map()** > Returns new array after applying a function on each element.

- **forEach()** > Loops through elements, doesn’t return a new array.

- **filter()** > Creates a new array containing only the elements that satisfy a given condition.

---

## 3. What are arrow functions in ES6?

Arrow functions is a shorter syntax for writing functions  

### Example:
```js
const add = (a, b) => a + b;
```
---

## 4. How does destructuring assignment work in ES6?

In ES6, destructuring assignment means easily separating values ​​from an array or object and assigning them to variables.

### Example:

#### Array Example
```js
const [a, b] = [1, 2];
console.log(a, b); // 1 2
```

#### Object Example
```js
const { name, age } = { name: "rakib", age: 20 };
console.log(name, age);

```
---

## 5. Explain template literals in ES6. How are they different from string concatenation?

ES6 Template Literals are strings written with backticks `, where variables or expressions can be embedded with ${...}.

### Example:

```js
const name = "karim";
console.log(`Hello, ${name}!`);
```
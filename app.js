 /*
Exercise 1: maxOfTwoNumbers()

In this exercise, create a function named maxOfTwoNumbers. 
It should take two numbers as inputs and return the larger number. 
If they're equal, return either one.

Exercise 1 has been completed for you:
*/

const maxOfTwoNumbers = (x, y) => {
  if (x >= y) {
    return x;
  } else {
    return y;
  }
}

console.log('Exercise 1 Result:', maxOfTwoNumbers(3, 9));


// Exercise two isAdult()

function isAdult(age) {
  if (age >= 18) {
    return 'Adult';
  } else {
    return 'Minor';
  }
}

console.log(`Exercise 2 Result`, isAdult(21))



//Exercise three isCharAVowel()

function isCharAVowel(character){
    if(character = `a`, `e`, `o`, `u`){
        return `True`;
    } else {
        return `False`;
    }
}

console.log(`Exercise 3 Result`, isCharAVowel(`a`))



//Exercise Four generateEmail()

function generateEmail(name, domain){
    return `${name}@${domain}`
}


console.log('Exercise 4 Result:', generateEmail("johnsmith", "example.com"));


//Exercise 5 greetUser()



function greetUser(name, timeOfDay){
    return `Good ${timeOfDay}, ${name}!`
}


console.log('Exercise 5 Result:', greetUser("Sam", "morning"))



//Excercise 6 maxOfThree

function maxOfThree(x,y,z){
    if(x >= y && x >= z) {
        return x;
    } else if( y >= x && y >= z){
        return y;
    } else{
        return z;
    }
}

console.log('Exercise 6 Result:', maxOfThree(5, 10, 8))


//Exercise 7 calculateTip()


function calculateTip(billAmount, tipPercentage){
    const tipAmount = billAmount * (tipPercentage/ 100)
    return tipAmount
}



console.log('Exercise 7 Result:', calculateTip(50, 20))


//Exercise 8 convertTemperature()


function convertTemperature(temperature, scale) {
  if (scale === 'C') {
    return (temperature * 9 / 5) + 32;
  } else if (scale === 'F') {
    return (temperature - 32) * 5 / 9;
  } else {
    return null;
  }
}

console.log('Exercise 8 Result:', convertTemperature(32, "C"))


//Exercise 9 basicCalculator()

function basicCalculator(a, b, op) {
    if (op === 'add') return a + b;
    if (op === 'subtract') return a - b;
    if (op === 'multiply') return a * b;
    if (op === 'divide') return b !== 0 ? a / b : 'Error: Division by zero';
    return 'Error: Invalid operation';
}

console.log('Exercise 9 Result:', basicCalculator(10, 5, "subtract"))
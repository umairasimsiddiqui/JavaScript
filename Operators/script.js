// Arthematic Operations

// Additions
let a = 13;
let b = 345;

console.log(a + b)
// Subtraction
console.log(b - a)
// Multiplication
console.log(a * b)
// Division
console.log(a / b)
// Modulus
console.log(a % b)
// Exponensation
console.log(b ** a)


// Comparison

// == or ===
{
    let a = 12;
    let b = "12";
    console.log(a == b)  // its trus bcoz its not strict it will not check the type
    console.log(a === b) // its false bcoz its strict it will check the type
}

// != not equal
{
    let a = "50";
    let b = 10;
    console.log(a != b) // its true bcoz its not equal its not strict it wil not check type
}
// !== not equal 
{
    let a = "45";
    let b = "45";
    console.log(a !== b) // its false bcoz its equal its strict it will check type
}

// > Greater then
{
    let a = 32;
    let b = 12;
    console.log(a > b) // its true bcoz its a is greater then b 
    console.log(a < b) // its false bcoz its a is greter than b
}

// >= Equal or Greater then
{
    let a = 12;
    let b = 45;
    console.log(a <= b) // its true bcoz a is less then b 
    console.log(a >= b) // its false bcoz a is less then b
}

// Assignment

// = 
{
    let a = 12; // = is used to assign value
    a += 3; // 12 me 3 add ho jaenge total = 15 
    a -= 2; // 15 me se 2 minus ho jaenge total = 13
    a *= 2; // 13 2 se multiply ho jaega total = 26
    a /= 2; // 26 2 se divide ho jaega total = 13
    a %= 4; // 13 4 me bat jaega total = 1
    console.log(a)
}

// Logical Operators

// &&
{
    let a = 12;
    let b = 20;
    console.log(a > 5 && b > 15) // its true bcoz both of the conditions are true
    console.log(a > 15 && b > 14) // its false bcoz one of the condition is false
    // || 
    console.log(a > 15 || b > 12) // its true bcoz one of the condition is true
    console.log(a > 12 || b > 12) // its also true bcoz both of the conditions are true
}

// Unary Operators 

{
    // + OR -

    let a = "13";
    let b = 22;
    console.log(+a) // it will change the string into number
    console.log(-b) // it will chnge the numbe into negative 
}

    // ++ OR -- OR ! OR typeof
{
    let a = 2;
    let b = 6;
    let c = true;
    let d = 12;
    console.log(++a) // it will add 1 in the value
    console.log(--b) // it wil minus 1 in the value
    console.log(!c)  // it will reverse the value into false    
    console.log(typeof d) // it will tell the type of value   
}

// Tenary
{
    let age = 18;
    
    let result = age >=18 ? "Adult" : "Child";
    console.log(result) //  it will print adult but if you chnge the value of age it will be chnge 
}

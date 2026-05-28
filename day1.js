console.log("hello world");

// variable :var, let, const
// Dynamically typed DataType

var a="hello"
console.log(a)

a=10
console.log(a)

let b=true
console.log(b)

const c=3.14
console.log(c)

//function scope example
let add=(x,y)=>{
    return x+y

}

console.log(add(5,10))


let sub=(x,y)=>x-y

console.log(sub(10,5))


//arrow function
let mul=(x,y)=>x*y

console.log(mul(5,10))


//template literals
let name="John"
let age=30
console.log(`My name is ${name} and I am ${age} years old.`)


//default parameter example arrow function
let calculate=(x,y=1)=>{
    return x/y
}
console.log(calculate(10)) // 10/1 = 10
console.log(calculate(10,2)) // 10/2 = 5
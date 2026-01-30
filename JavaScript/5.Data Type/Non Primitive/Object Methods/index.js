let emp={
    eId:101,
    eName:'Santhosh',
    eSal:10000,

}

Object.seal(emp);
Object.freeze(emp);

emp.eName='Santosh Kumar'
emp.city="Benglore"

console.log(emp);
console.log(Object.keys(emp))
console.log(Object.values(emp))
console.log(Object.entries(emp))
console.log(Object.isSealed(emp))
console.log(Object.isFrozen(emp))


//call apply bind

const person={name:"sudesh",city:"Mysore"}
function greet(greeting){
    console.log(`${greeting} my name is ${this.name} and my place is ${this.city}`)
}
greet.call(person,"hey")
const greetBind=greet.bind(person,"Hello")
greetBind()
greet.apply(person,["hiii"])



let stud={
    sname:'sanvi',
    sAge:22,
    sID:201,
    sPassword:'Sanvi@2004'

}

let a=Object.fromEntries(Object.entries(stud).filter(([key])=>key !=='sPassword'))
console.log(a);

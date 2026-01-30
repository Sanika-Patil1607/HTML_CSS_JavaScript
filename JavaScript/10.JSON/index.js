let emp={
    eName:"Sanvi",
    eId:101,
    ePlace:"Mysore"
}

console.log(emp)
console.log(JSON.stringify(emp))   //Converts a JavaScript value to a JavaScript Object Notation (JSON) string.
console.log(JSON.parse(JSON.stringify(emp))) //
// In JavaScript, shallow and deep concepts mainly relate to how data is copied and referenced in memory.

let student1 = {
  name: "Sanika",
  address: {
    city: "Pune"
  }
};

let student2 = { ...student1 }; // shallow

student2.address.city = "Mumbai";
student1.name='sanvi';

console.log(student1.address.city); // Mumbai ❌
console.log(student2.address.city); // Mumbai
console.log(student1.name);
//Reason: address is shared between both objects.



//deep copy->Deep means copying all levels, including nested objects. Each object has its own memory.

let stud3={
    name:"Aish",
    address:{
        city:"Pune"
    }
};

let stud2=structuredClone(stud3);

stud2.address.city="Mumbai";
console.log(stud2.address.city);
console.log(stud3.address.city);

//Both variables point to the same object in memory.
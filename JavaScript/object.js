// let a={
//     type:"car",
//     name:"fortuner",
//     model:"legender",
//     price:"50 lakh"
// }
// console.log(a.type)
// console.log(a)
// console.log(typeof(a))
// a.feature="manual";
// console.log(a)
// delete a.price
// console.log(a)
// console.log(a["model"])
// console.log(Object.keys(a))
// console.log(Object.values(a))
// console.log(Object.entries(a))
// for(keys in a){
//     console.log(keys,a[keys])
// }
// const {name,type}=a
// console.log(a)
// let arr=[10,20,30,40,50]
// const [f,s]=arr;
// console.log(f,s)
// let temp=Object.keys(a)
// for(let [keys,values] of a){
//     console.log(keys,values)
// }
// console.log(a)

const tinder= new Object()  // Singleton Object(constructor ki help se jab ham initialize karwate )
// console.log(tinder)

const newid={
    mail:"someone@google.com",
    name:{
        usercase_name:{
            firstname:"salik",
            lastname:"khan"
        }
    }
}
// console.log(newid.name.usercase_name)

let obj1={1:"a",2:"b"}
let obj2={3:"a",4:"b"}
// console.log({obj1,obj2})
//let obj3=Object.assign(obj1,obj2);
// console.log(obj3)
let obj3={...obj1,...obj2}
console.log(obj3)
console.log(Object.keys(obj1))
console.log(Object.values(obj1))
console.log(obj3.hasOwnProperty('a'))

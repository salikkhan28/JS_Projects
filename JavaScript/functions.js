function isloggedin(username="jack"){
    if(!username) {
        //console.log("Enter username:")
        return;
    }
    return `${username} just logged in`
}
let logged=isloggedin()
// console.log(logged)

// Rest operator(It allows the Multiple arguments to  gather and return an array)
function numbers(...n){
    return n
}
//console.log(numbers(200,300,400,500))
let obj ={
    username:"Salik",
    Skills:"DSA , Development",
    For:"SDE",
    LoginDays:['Monday','Tuesday','Wednesday','and Thurday']
}
function userObject(User){
    if(!obj){
        console.log("Object doesnt exist") 
        return
    }
    return `${obj.username} is a developer who has skilled in ${obj.Skills} for the role of ${obj.For} and who will be availaible at ${obj.LoginDays}. `
}
console.log(userObject(obj));
// function handleClick(){
//     const element = document.getElementById("first");
//     element.textContent="Strike is coming";
// }

// const element = document.getElementById("first");
// console.log(element);
// element.addEventListener('click',()=>{
//     element.textContent="I am the hero";
// })

// const child1=document.getElementById('child1');
// child1.addEventListener('click',()=>{
//     child1.textContent="First Child Clicked";
// })
// const parent=document.getElementById('parent');
// console.log(parent.children)
// for(let child of parent.children)
// {
//     child.addEventListener('click',()=>{
//         child.textContent= "I am clicked"
         
//     })
// }
const grandParent=document.getElementById('grandparent');
grandParent.addEventListener('click',()=>{
   // grandParent.textContent="Grand Parent Clicked";
    console.log("Grand Parent Clicked");
})
const parent=document.getElementById('parent');
parent.addEventListener('click',(event)=>{
   // parent.textContent="Parent Clicked";
    console.log("Parent Clicked");
    event.stopPropagation();
})
const child=document.getElementById('child');
child.addEventListener('click',(event)=>{
   // child.textContent="Child Clicked";
    console.log("Child Clicked");
    event.stopPropagation();
    console.log(event.target);
    event.target.textContent="Child Clicked";
})  
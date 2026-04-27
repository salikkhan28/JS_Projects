// console.log("YO")
// CRUD OPERATIONS IN DOM
const temp=window.document.createElement("h2")
temp.innerText="Strike is coming"
console.log(temp)
temp.id="second"
const element=document.getElementById("first")
element.after(temp)
temp.style.color="red"

const newelement=document.createElement("h3")
newelement.textContent="Eid Mubarak"
element.before(newelement)
newelement.style.color="green"
newelement.classList.add("new")
newelement.id="third"
newelement.style.fontSize="30px"
newelement.style.fontFamily="cursive"
newelement.style.backgroundColor="red"
console.log(newelement)

newelement.getAttribute 

const list1=document.createElement("li")
list1.textContent="goku"
list1.style.color="blue"
list1.color="blue"
const list2=document.createElement("li")
list2.textContent="vegeta"
list2.style.color="blue"
const list3=document.createElement("li")
list3.textContent="broly"
list3.style.color="blue"
const list4=document.createElement("li")
list3.textContent="picolo"
list3.style.color="blue"
const listing=document.getElementById("listing")
 const thelist=document.getElementById("listing")
thelist.append(list1,list2)
thelist.prepend(list3)
listing.append(list4)

const unorderElement=document.getElementById("listing")
const fragment=document.createDocumentFragment()

const characters=["goku","vegeta","broly","picolo"]
for(let heroes of characters){
    const list=document.createElement("li")
    list.textContent=heroes
    fragment.append(list)
}
unorderElement.append(fragment)

const parent = document.getElementById("parent");
parent.addEventListener("click",(e)=>{
    //console.log(e.target);
    const child = e.target; // Jis bhi element pe click hoga, uska reference child variable me store hoga
    document.body.style.backgroundColor = child.textContent;
})
const body=document.querySelector("body");
body.addEventListener("click",(e)=>{
    console.log(e.clientX,e.clientY);
    const circleELemnent=document.createElement("div");
    circleELemnent.classList.add("circle");
    const color=['red','blue','green','yellow','pink','cyan'];
    circleELemnent.style.backgroundColor=color[Math.floor(Math.random()*color.length)];
    circleELemnent.textContent="FAAAAAAAAAH"
    circleELemnent.style.top=`${e.clientY}px`;
    circleELemnent.style.left=`${e.clientX}px`;
    body.append(circleELemnent);
    setTimeout(()=>{
        circleELemnent.remove();
    },5000)
})
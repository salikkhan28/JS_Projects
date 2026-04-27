
const div=document.querySelector('div');
setInterval(()=>{ // function that will run every 1000 milliseconds (1 second)
    let time=new Date();
    div.textContent=time.toLocaleTimeString();
},1000)

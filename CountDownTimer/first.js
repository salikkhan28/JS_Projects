setInterval(()=>{
const result=document.getElementById('result')
// Olympic Games Countdown timer= Current date - start date
const current = Date.now();
//console.log(current);
const olympicTime = new Date(2028,6,14).getTime();
//console.log(olympicTime);
let timer=olympicTime-current;
const day=Math.floor(timer/(1000*60*60*24)); // converting milliseconds to days
timer%=(1000*60*60*24); // remaning seconds left after calculating days
const hours=Math.floor(timer/(1000*60*60)); // converting milliseconds to hours
timer%=(1000*60*60); // remaning seconds left after calculating hours
const minutes=Math.floor(timer/(1000*60)); // converting milliseconds to minutes
timer%=(1000*60); // remaning seconds left after calculating minutes
const seconds=Math.floor(timer/1000); // converting milliseconds to seconds
result.textContent=`${day} days ${hours} hours ${minutes} minutes ${seconds} seconds left for Olympic Games 2028`
},1000)
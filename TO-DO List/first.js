const form = document.querySelector('form');
const allTasks = document.querySelector('#allTask');
const input = document.querySelector('input');
form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const text=input.value.trim();
    if(text==""){
        return;
    }
    const parent=document.createElement('div');
    const task=document.createElement('span');
    task.style.marginRight='20px';
    task.textContent=text;
    const deletebutton=document.createElement('button');
    deletebutton.textContent='Delete';
    deletebutton.style.width='50px';
    const donebutton=document.createElement('button');
    donebutton.textContent='Done';
    donebutton.style.marginRight='10px';
    donebutton.style.width='50px';
   
    parent.append(task,donebutton,deletebutton);

    allTasks.append(parent);

    deletebutton.addEventListener('click',()=>{
        allTasks.removeChild(parent);
    })
    donebutton.addEventListener('click',()=>{
        task.style.textDecoration='line-through';
        task.style.color='gray';
    })
    form.reset();
})
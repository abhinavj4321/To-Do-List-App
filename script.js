const taskInput=document.getElementById("taskInput");
const taskList=document.getElementById("taskList");
function addTask(){
    if(taskInput.value===''){
        alert("Please enter a task!");
        return;
    }
    else{
        const li=document.createElement("li");
        li.innerHTML=taskInput.value;
        taskList.appendChild(li);
        taskInput.value='';
        let span=document.createElement("span");
        span.innerHTML="\u00d7";
        li.appendChild(span);
        saveTasks()
    }
}
taskList.addEventListener("click",function(e){
    if(e.target.tagName==="LI"){
        e.target.classList.toggle("checked");
        saveTasks()
    }
    if(e.target.tagName==="SPAN"){
        e.target.parentElement.remove();
        saveTasks()
    }
},false);

function saveTasks(){
    localStorage.setItem("tasks",taskList.innerHTML);
}
function loadTasks(){
    taskList.innerHTML=localStorage.getItem("tasks");
}
window.onload=loadTasks;
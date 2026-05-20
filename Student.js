
// initialize task 

let tasks =    // create variable
JSON.parse(               // converts text into js array
localStorage.getItem(   
"studentTasks"    // get saved task from local storage
)
) || [];     // creates empty array if no data in local storage


function addTask(){  // run when add task button is clicked

let taskName=     
document.getElementById(     // get task name from input field
"taskName"
).value;

let priority=
document.getElementById(  // get selected priority
"priority"
).value;

let category=
document.getElementById(    // get selected category
"category"
).value;

let notes=
document.getElementById(   // get  selected notes 
"notes" 
).value;

let date=
document.getElementById(   // gets seleced date
"date"
).value;


if(taskName===""){ // check task empty

alert(
"Please enter task"   // warning msg
);

return;   // stops

}


tasks.push({     // add new task

id:Date.now(),
name:taskName,      // stores all
priority:priority,
category:category,
notes:notes,
date:date,
completed:false   // initrially false

});


saveData();

loadTasks();   // refreshes and  dislays new task

clearFields();

}

function loadTasks(){    // to disply tasks

let search=
document.getElementById(      // get search ip
"search"
).value.toLowerCase();


let output="";         // store html o/p
tasks.filter(task=>  
task.name              
.toLowerCase()         // check name
.includes(search)
||
task.category
.toLowerCase()        // check category
.includes(search)
||
task.notes
.toLowerCase()         // check notes
.includes(search)

)

.forEach(task=>{  // loop for each task and add html content to o/p

output += ` 

<div class="card task-card mb-3 priority-${task.priority.toLowerCase()} ${task.completed ? 'border-success' : ''}">
  <div class="card-body">         
    <div class="d-flex flex-column flex-md-row justify-content-between gap-3">
      <div>
        <h5 class="mb-2 ${task.completed ? 'completed' : ''}">${task.name}</h5>
        <div class="mb-2">  
          <span class="badge bg-info text-dark me-1">${task.category}</span>
          <span class="badge priority-badge ${task.priority === 'High' ? 'bg-danger' : task.priority === 'Medium' ? 'bg-warning text-dark' : 'bg-success'}">${task.priority}</span>
        </div>
        <p class="mb-1 text-muted">${task.notes || 'No notes added.'}</p>
        <p class="mb-0"><small>Due: ${task.date || 'Not set'}</small></p>
      </div>
      <div class="d-flex flex-row flex-md-column gap-2 align-items-end">
        <button class="btn btn-sm btn-outline-success" onclick="completeTask(${task.id})">${task.completed ? 'Undo' : 'Complete'}</button>
        <button class="btn btn-sm btn-outline-danger" onclick="deleteTask(${task.id})">Delete</button>
      </div>
    </div>
  </div>
</div>

`;
});   // task.any is diplay.any
      // onclick calls complete and delete function 


document.getElementById(
"taskContainer"             // display task in webpage
).innerHTML=output;

}


function completeTask(id){

tasks=
tasks.map(task=>{   // loop for each task

if(task.id===id){   // check selected task id

task.completed=
!task.completed;

}

return task;         

});

saveData();

loadTasks();

}



function deleteTask(id){

tasks=
tasks.filter(
task=>task.id!==id       // keep tasks where id does not match 
);

saveData();

loadTasks();

}


function saveData(){       // create function to save data

localStorage.setItem(
"studentTasks",           
JSON.stringify(tasks)   //Converts task array into JSON text and stores it in browser memory
);

}


function clearFields(){

document.getElementById(
"taskName"                       // create taskname
).value="";

document.getElementById(
"category"                       // create category
).value="Study";

document.getElementById(
"notes"                            // create notes
).value="";

document.getElementById(
"date"                          // create date
).value="";

}


loadTasks();                 // load tasks when page loads
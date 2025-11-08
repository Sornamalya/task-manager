import { useState } from "react";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";
import "./TaskManager.css"

function TaskManager()
{
    const [tasks,setTasks]=useState([]);
     
function addTask(text)
{
    const newTask={id:Date.now(),text,completed:false}
    setTasks([...tasks,newTask]);
}

function toggleTask(id)
{
    setTasks( tasks.map((task)=>task.id===id?{...task, completed:!task.completed}:task));
   
}
function deleteTask(id)
{
    setTasks( tasks.filter((task)=>task.id!==id));
}

    return(
        <>
        <h1>Task Manager</h1>
        <TaskForm addTask={addTask}/>
        <TaskList tasks={tasks} toggle={toggleTask} delete={deleteTask} />
        
        <p>Total Number Of Tasks:{tasks.length}</p>


        </>
    )
}

export default TaskManager;
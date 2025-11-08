import { useState } from "react";

function TaskForm(props)
{
    const [value,setValue]=useState("");
    function handleSubmit(event)
    {
       event.preventDefault();
      if(value.trim())
        props.addTask(value);
       else
        alert('Enter a valid task')
       setValue("");


    }
    return(
        <>
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Enter Task to Add" onChange={(e)=>setValue(e.target.value)}  className="add-task-input" value={value}/>
            <button className="add-task-btn" type="submit">Add Task</button>
        </form>

        </>
    )
}

export default TaskForm;
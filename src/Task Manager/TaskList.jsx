function TaskList(props)
{
    return(
        <>
           <ul className="task-list">
            {props.tasks.map((task,index)=> <li key={index} > <span onClick={()=>props.toggle(task.id)} className={task.completed===true?"completed":""}>{task.text}</span>
            <span onClick={()=>props.delete(task.id)} className="delete">x</span>

            </li>)}
           
           </ul>


        </>
    )
}

export default TaskList;
import { useState } from "react"
import "./todo.css"
import Listtask from "./listtask"
import Addtask from "./addtask"
const todo = () => {
    const [tasks , setTasks] = useState([]);


    function addTask(title) {
        if(title ==""){
            null
        }else{
        const newTask = [...tasks, { title }]
        setTasks(newTask);
        }
    }
    const removeTask = (index)=>{
        const newTask = [...tasks]
        newTask.splice(index,1);
        setTasks(newTask);
    }
  return (
    <>
        <div className="todo-container">
        <div className="header">
           <h3> TODO APP📝</h3>
        </div>
        <div className="add-task">
            <Addtask addtask={addTask}/>
        </div>
        <div className="tasks">
            {tasks.map((task , index)=>(
                <Listtask 
                task={task} 
                removeTask = {removeTask} 
                index ={index} 
                key={index}
                />
            ))}
           
        </div>
        </div>
    </>
  )
}

export default todo
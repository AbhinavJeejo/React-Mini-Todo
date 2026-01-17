import { useState } from "react"

const addtask = ({addtask}) => {
  const [ value , setValue] = useState("");
  const addItem = ()=>{
    addtask(value);
    setValue("")
  }
  return (
    <>
        <div className="input-container">
            <input 
            type="text"
            className="input"
            value= {value}
            placeholder="Add a new task  here..."
            onChange={(e)=>{setValue(e.target.value)}}
            />
            <button className="add-btn" onClick={addItem}>ADD</button>
        </div>
    </>
  )
}

export default addtask
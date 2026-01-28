import React, { useState } from "react";
import { X } from 'lucide-react';
const App = () => {
   const [title, setTitle] = useState('')
   const [details, setDetails] = useState('')
   const [task,setTask] = useState([])
  const submitHandler =(e)=>{
    e.preventDefault()
    const copyTask =[...task];
    copyTask.push({title,details})
    setTask(copyTask)
    console.log(task)
    setTitle('')
    setDetails('')
    
    
  }
  const deletNote =(idx)=>{
    const copyTask = [...task];
    copyTask.splice(idx,1)
    setTask(copyTask)
  }
 
  return (
    <div className="h-screen lg:flex bg-black text-white">
      <form onSubmit={(e)=>{
        submitHandler(e)
      }} className="flex lg:w-1/2  items-start p-10">
        
        <div className="flex gap-4 w-1/2 items-start flex-col">
        <h1 className="text-3xl font-bold">Add Notes</h1>
        
          <input
            type="text"
            placeholder="Enter Notes Heading"
            className="px-5 w-full py-2 border-2 rounded"
            value={title}
            onChange={(e)=>{
              setTitle(e.target.value)
            }}
            
          />

          <textarea
            type="text"
            placeholder="Write Details"
            className="px-5 w-full h-32 py-2 border-2 rounded"
            value={details}
            onChange={(e)=>{
              setDetails(e.target.value)
            }}

          />

          <button className="bg-white w-full text-black px-5 py-2 rounded">
            Add Note
          </button>
        </div>

      
      </form>
      
      <div className=" p-10 lg:w-1/2 lg:border-l-2 ">
        <h1 className="text-xl font-bold">Your Notes</h1>
        <div className="flex flex-wrap gap-10 mt-5 h-[90%] overflow-auto">
          {task.map(function(elem,idx){
            return <div key={idx} className=" flex flex-col  justify-between relative h-53 w-42 rounded-2xl px-6  py-8 bg-cover bg-[url('https://static.vecteezy.com/system/resources/previews/024/584/422/original/brown-sticky-note-with-paper-clip-png.png')] text-black">
              {/* <h2 className="absolute top-5 right-5 bg-red-400 rounded-full p-1 mt-4"><X size={16} /></h2> */}
             <div>
             <h3 className="leading-tight text-xl font-bold">{elem.title}</h3>
              <p className="mt-2 leading-tight font-xs font-semibold text-gray-700">{elem.details}</p>
            </div>
            <button onClick={()=>{
              deletNote(idx)
            }} className="w-full cursor-pointer active:scale-95 bg-red-500 py-2 px-1 ml-1.5 text-xs font-bold rounded  text-white">Delete</button>
            
            </div>
          
          })}
        


      
        </div>
        </div>
      

    </div>
  )
}

export default App;

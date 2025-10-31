"use client"
import { useState } from 'react'
import React from 'react'
import Add from './Add'

const AllTasks = () => {
  const [showAdd, setshowAdd] = useState(false)  // Changed to null initially
  const [tasks, settasks] = useState([
    {
      id:1,
      title:"buy breakfast",
      description:"buy milk and eggs",
      date:"00/00/0000",
      status:"completed"
    }
  ])

  const handleAddTask = (newTask) =>{
    settasks([...tasks, newTask])
    setshowAdd(false)
  }
  return (
    <div className=''>
      <h1 className='font-bold text-4xl m-4'>All Tasks</h1>
      
      <div className="flex flex-wrap gap-4">
        {tasks.map((tasks) =>(

          <div key={tasks.id} className='flex flex-col justify-between p-2 min-h-[180px] shadow-md m-2 bg-amber-50 rounded-2xl w-64'>
          <div>

            <h1 className='text-2xl font-bold'>{tasks.title}</h1>
            <h2>{tasks.description}</h2>
            <div className='mt-6'>{tasks.date}</div>
            <div className='flex justify-between mt-1 gap-6'>
              <p className='pr-3 pl-3 p-1 rounded-2xl bg-green-600'>{tasks.status}</p>
          </div>
              <button>edit</button>
              <button>delete</button>
            </div>
        </div>
        ))}

        <button onClick={() => setshowAdd(true)}>
          <div className='box flex flex-col items-center justify-center cursor-pointer p-6 h-38 m-2 bg-amber-50 rounded-2xl w-64'>
            <lord-icon
              src="https://cdn.lordicon.com/lzsupfwm.json"
              trigger="hover"
              delay="2000"
              style={{ width: "70px", height: "70px" }}
            >
            </lord-icon>
            <p className=''>Add Task</p>
          </div>
        </button>
      </div>
      {showAdd && (<Add onClose={()=> setshowAdd(false)}
      onSave={handleAddTask}/>
      )}
    </div>
  )
}

export default AllTasks
"use client"

import { useState } from 'react'
import React from 'react'

const Add = ({onClose, onSave, filledit}) => {

const [title, settitle] = useState(filledit? filledit.title : '')
const [description, setdescription] = useState(filledit? filledit.description : '')
const [date, setdate] = useState(filledit? filledit.date : new Date().toISOString().split('T')[0])
const [status, setstatus] = useState(filledit? filledit.status : 'pending')
    
const handlesubmit =() => {
    const newTask={
        id: filledit ? filledit.id : Date.now(),
        title,
        description,
        date,
        status
    }
    onSave(newTask)
}
  return (
    <>
    <div onClick={onClose} className='fixed inset-0  z-40'></div>
    <div className='fixed bottom-1/2 bg-slate-400  left-1/2 transform -translate-x-1/2  translate-y-1/2  rounded-2xl p-6 w-90 h-110 z-50 shadow-2xl'>
     
     <div className='flex'>
        <h1 className='text-xl pr-40 font-bold mb-2'>Create a Task</h1> <span><button onClick={onClose}><img className='' src="cancel.svg" alt="" /></button></span>
        </div>

      <div className="title">
        <h2>Title</h2>
        <input value={title} onChange={(e) => settitle(e.target.value)} className='border-black border-2 bg-white mb-1 rounded-xl p-2 w-full' type="text" />
      </div>

      <div className="des">
        <h2>Description</h2>
      <textarea value={description} onChange={(e) => setdescription(e.target.value)} name="des" className='border-2 bg-white mb-2 p-2 rounded-xl w-full h-30' id=""></textarea>
      </div>

      <div className="Date">
        <h2>Date</h2>
        <input value={date} onChange={(e) =>setdate(e.target.value)} type="date" className='rounded-2xl bg-white mb-2 border-2 p-2 w-full' name="" id="" />
      </div>

      <div className="status mb-6 flex items-center gap-4">
        <div className="flex-1">
          <h2>Status</h2>
          <select value={status} onChange={(e)=>{setstatus(e.target.value)}} className='border-2 bg-white rounded-xl p-2 w-full'>
            
            <option value="pending">Pending</option>
            <option value="important">Important</option>
            <option value="do it now">Do it Now</option>
            <option value="completed">Completed</option>
          </select>
        </div>
        <div className='bg-purple-500 rounded-2xl p-2 mt-5 flex items-center gap-2'>
          <button onClick={handlesubmit} className='flex items-center gap-2'>
            <img src="add.svg" alt="" />
            <span>{filledit  ? "Edit Task" : "create task"}</span>
          </button>
        </div>
      </div>
    </div>
    </>
  )
}

export default Add
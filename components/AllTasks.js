"use client"
import { useEffect, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import React from 'react'
import Add from './Add'

const AllTasks = ({tasks, onEdit, onDelete, handleStatus, onAddClick, handleEdit}) => {
 
  return (
    <div className=''>
      <h1 className='font-bold text-4xl m-4'>All Tasks</h1>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {tasks.map((task) => (
          <div 
            key={task.id} 
            className="flex flex-col justify-between p-4 min-h-[200px] shadow-md bg-amber-50 rounded-2xl relative"
          >
            <div className="flex-1 overflow-hidden">
              <h1 className="text-2xl capitalize font-bold">{task.title}</h1>
              
              <div className="max-h-[70px] overflow-hidden text-gray-700 mt-1">
                {task.description}
              </div>

              <div className="mt-2 text-sm text-gray-600">{task.date}</div>
            </div>

            <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-200">
              <p className={`px-3 py-1 rounded-2xl text-white ${handleStatus(task.status)}`}>
                {task.status}
              </p>

              <div className="flex gap-2">
                <button onClick={() => onEdit(task.id)}>
                  <img src="edittask.svg" alt="Edit" className="w-5 h-5" />
                </button>
                <button onClick={() => onDelete(task.id)}>
                  <img src="delete.svg" alt="Delete" className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
        
        <button 
          className='flex flex-col items-center justify-center cursor-pointer p-6 min-h-[200px] bg-amber-50 rounded-2xl shadow-md' 
          onClick={() => {onAddClick()}}
        >
          <lord-icon
            src="https://cdn.lordicon.com/lzsupfwm.json"
            trigger="hover"
            delay="2000"
            style={{ width: "70px", height: "70px" }}
          >
          </lord-icon>
          <p className=''>Add Task</p>
        </button>
      </div>
    </div>
  )
}

export default AllTasks
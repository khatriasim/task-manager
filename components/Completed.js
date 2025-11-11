import React from 'react'

const Completed = ({tasks, onEdit, onDelete, handleStatus, handleEdit}) => {
  const compTask =  tasks.filter(imptask => imptask.status?.toLowerCase() === "completed")
  return (
        <div>
      <h1 className='font-bold text-4xl m-4'>Completed Tasks</h1>
      
      <div className="grid grid-cols-1 sm-grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {compTask.length === 0 ? (
          <p className="text-gray-600 text-xl m-4 font-bold">You didnt Complete any Task!</p>
        ) : (
          compTask.map((task) => (
            <div 
              key={task.id} 
              className='flex flex-col justify-between p-2 min-h-[200px] shadow-md m-2 bg-amber-50 rounded-2xl '
            >
              <div>
                <h1 className='text-2xl capitalize font-bold'>{task.title}</h1>
                <h2 className='pb-9 capitalize'>{task.description}</h2>
                <div className='mt-2'>{task.date}</div>
                <div className='flex flex-wrap items-center gap-3 mt-4'>
                  <p className={`pr-3 pl-3 p-1 rounded-2xl text-white ${handleStatus(task.status)}`}>
                    {task.status}
                  </p>
                  <div className="flex gap-2 ml-auto">
                    <button onClick={() => onEdit(task.id)}>
                      <img src="edittask.svg" alt="Edit" />
                    </button>
                    <button onClick={() => onDelete(task.id)}>
                      <img src="delete.svg" alt="Delete" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Completed

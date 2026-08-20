import React from 'react'
import CreateNote from './CreateNote'

const DisplayNote = ({task, deleteTask}) => {

  return (

    <div className='h-auto w-full lg:w-1/2 p-5'>
      <h1 className='font-bold text-5xl m-2 p-4'>Recent Notes</h1>
      <div className='flex flex-wrap gap-5 items-center overflow-y-auto'>
       {task.map(function(el, idx){

       
        return  <div key={idx} className='flex flex-col justify-between h-70 w-55 bg-white text-black rounded-2xl p-4 '>
          <div>
          <h2 className='font-bold leading-tight text-3xl'>{el.title}</h2>
          <p className='text-gray-600 font-semibold text-xl mt-2 overflow-hidden'>{el.detail}</p>
          </div>
          <button onClick={()=>{deleteTask(idx)}} className=' top-50 h-10 w-full bg-red-700 text-white font-bold rounded-lg cursor-pointer active:scale-95'>Delete</button>
        </div>
       })}          
        
      </div> 
    </div>
  )
}

export default DisplayNote
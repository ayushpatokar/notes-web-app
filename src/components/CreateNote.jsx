import React, { useState } from 'react'

const CreateNote = ({setTask}) => {

  const [title, setTitle] = useState('')
  const [detail, setDetail] = useState('')

  const submitHandler = (e) => {

    e.preventDefault();
    setTitle('')
    setDetail('')

     const newTask = {
      title: title,
      detail: detail
    }

    setTask(prevTask => [...prevTask, newTask])
  }


  return (

    <form onSubmit={(e) => { submitHandler(e) }}
      className='flex flex-col w-full lg:w-1/2 h-auto p-5 border-r-0 sm:border-b-5 lg:border-r-5'>

      <h1 className='font-bold text-5xl m-2 p-4'>Add Notes</h1>

      <input className='h-15 w-full  border-4 rounded md:w-[90%] text-2xl font-bold  outline-none md:m-5'
        type="text"
        placeholder='Enter notes heading..'
        value={title} onChange={(e) => {
          setTitle(e.target.value)
        }} />

      <textarea className='h-30 w-full border-4 rounded md:w-[90%] text-2xl font-bold  my-1 outline-none md:m-5'
        placeholder='write details..'
        value={detail} onChange={(e) => {
          setDetail(e.target.value)
        }}></textarea>

      <button className='rounded-md bg-white text-black w-full md:w-[90%] h-15 text-2xl font-semibold md:m-5 outline-none cursor-pointer active:scale-95 active:bg-gray-300'>
        Add Note
      </button>

    </form>


  )
}

export default CreateNote
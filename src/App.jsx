import React, { useState } from 'react'
import CreateNote from './components/CreateNote'
import DisplayNote from './components/DisplayNote'

const App = () => {

  const [task, setTask] = useState([])

  const deleteTask = (index) => {
    setTask(prevTask => prevTask.filter((_, i) => i !== index))
  }

  return (
    <div className='bg-black min-h-screen w-full flex flex-col lg:flex-row text-white'>
      
      <CreateNote setTask={setTask} />

      <DisplayNote
        task={task}
        deleteTask={deleteTask}
      />

    </div>
  )
}

export default App
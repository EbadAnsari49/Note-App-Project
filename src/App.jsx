import React, { useState } from 'react'

const App = () => {
   
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')

  const [task, setTask] = useState([])

  const submitHandler = (e) =>{
    e.preventDefault()
    
   const copyTask = [...task];
   copyTask.push({title,details})
    
   setTask(copyTask)
    console.log(copyTask);
    
  
   
    setTitle('');
    setDetails('');
    
  }

    const deletenote = (idx) => {
      const copyTask = [...task];
      copyTask.splice(idx, 1);
      setTask(copyTask);
    };
  return (
  <div className='bg-black h-screen text-white lg:flex'>
    <form onSubmit={(e)=>{
      submitHandler(e)
    }} className='flex gap-5 lg:w-1/2 flex-col items-start p-10 '>
      <h1 className='text-4xl font text-pink-600'>ADD NOTES</h1>
      {/*Heading value notes*/}
      <input type="text" placeholder='Enter your NOTES' className='border-2 px-5 py-2  w-full outline-none rounded text-white font-medium' value={title} onChange={(e)=>{
        setTitle(e.target.value)
      }} />

       {/*details  notes*/}
      <textarea type="text" placeholder='enter your detail' className='border-2 px-5 py-2  w-full outline-none rounded h-40 flex items-start flex-row font-medium' value={details}
      onChange={(e)=>{
        setDetails(e.target.value)
      }}/>

      <button className='border-2 px-5 py-2 active:scale-90 w-full  rounded bg-white text-black outline-none font-medium'>ADD NOTES</button>
    
     
    </form>
    <div className=' lg:w-1/2  p-10 lg:border-l'>
      <h1 className='text-4xl font text-pink-600'>YOUR NOTES</h1>
      <div className='flex flex-wrap items-start justify-start gap-5 mt-5 h-[90%] overflow-auto'>
  {task.map(function(elem, idx){
    return (
      <div 
        key={idx} 
        className="flex justify-between flex-col items-start h-60 w-45 rounded-2xl text-black pt-10.5 pb-4  px-5 bg-cover bg-center"
        style={{ backgroundImage: `url('https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png')` }}
      >
      <div>
        <h3 className='leading-tight font-bold text-xl'>{elem.title}</h3>
        <p className='mt-2 leading-tight text-gray-500 font-bold'>{elem.details}</p>
      </div>
        <button onClick={()=>{
          deletenote(idx)
        }} className='w-full bg-red-600 text-white py-1 text-xs rounded font-bold active:scale-90 cursor-pointer '>Delete item</button>
      </div>
    )
  })}
</div>

    </div>
  </div>
  )
}

export default App
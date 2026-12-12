import React from 'react'
import {useState, useEffect} from 'react'

const App = () => {
  const [time,setTime] = useState(new Date());

  useEffect(() => {
    const timer=setInterval(()=>{
      
    },1000)



  },[])

  const hour=time.getHours();
  const minute=time.getMinutes();
  const second=time.getSeconds();
  const ampm=hour>=12?'PM':'AM';
  return (
    <>
      <h1>Digital Clock</h1>
      <p>{hour}:{minute}:{second} {ampm}</p>
    </>
  )
}

export default App
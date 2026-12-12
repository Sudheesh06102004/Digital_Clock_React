import React from 'react'
import {useState, useEffect} from 'react'

const App = () => {
  const [time,setTime] = useState(new Date());

  useEffect(() => {
    const timer=setInterval(()=>{
      setTime(new Date());
    },1000)
    return () => clearInterval(timer);
  },[])

  const hour=time.getHours()%12 || 12;
  const minute=String(time.getMinutes()).padStart(2,'0');
  const second=String(time.getSeconds()).padStart(2,'0');
  const ampm=hour>=12?'PM':'AM';
  return (
    <>
      <h1>Digital Clock</h1>
      <p>{hour}:{minute}:{second} {ampm}</p>
    </>
  )
}

export default App
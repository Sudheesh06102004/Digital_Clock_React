import React from 'react'
import {useState, useEffect} from 'react'
import Header from './Header'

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
      <Header />  
      <div className='container'>
      <h1>Digital Clock</h1>
      <p>{hour}:{minute}:{second} {ampm}</p>
      </div>
    </>
  )
}

export default App
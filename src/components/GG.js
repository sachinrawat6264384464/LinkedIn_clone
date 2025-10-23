import React from 'react'
import Education from './Education'
import Experience from './Experience'
import Header from './Header'
import Kills from './kills'


const GG = () => {
  return (
    <div style={{padding:"20px"}}>
      <Header/>
   
      <Kills/>
      <Education/> 
      <Experience/>
    </div>
  )
}

export default GG;

import React, { useState } from 'react'

function Add() {
    const[a,b] =useState(false)
  return (
    <div>{a===false ?"hello":"hiii"}
    <button onClick={()=>b(!a)}>click</button>
    </div>
  )
}

export default Add
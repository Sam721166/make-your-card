import { useState } from 'react'
import './App.css'
import {Input} from "./components/input"
import Code from "./components/code"

function App() {

  return (
    <>
      <Input />
      <div className="footer">
        <p>mady by sam | © {new Date().getFullYear()} All rights reserved.</p>
      </div>
      
    </>
  )
}

export default App

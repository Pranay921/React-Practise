import React from 'react'
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from "./component/Home.jsx"
import Design from "./component/Design.jsx"
import Add1 from "./component/addFunction.jsx"
import Button1 from "./component/button1.jsx"
import Statefull from './component/stateFull.jsx'
import Toggle from "./component/toggle.jsx"
function App() {
  const child=React.createElement("div",null,"hello chile");
  const element = React.createElement("h2", { className: "greeting" }, "hello world");
return <>
{element} 
<div className="greetng1">Hello Bounce!</div>
<div className="parent">
  <div className="child">I am the chile </div>
</div>


  <Home> </Home>
  <Design></Design>
  <Add1 a={5} b={6}/>
  <Button1></Button1>
  <Statefull></Statefull>
  <Toggle>
    
  </Toggle>
</>
}

export default App

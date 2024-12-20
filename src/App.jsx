import { BrowserRouter, Routes, Route } from "react-router";
import React from 'react'
import Home from './Pages/Home'
import Project from './Pages/Project'
import ContactUs from './Pages/ContactUs'
import LayOut from "./Components/LayOut";
import Test from "./Components/Test";
import TestLayOut from "./Components/TestLayOut";
import Learning from "./Components/Learning"
import Todos from "./Pages/Todos";
import { GridLoader } from "react-spinners";
const App = () => {
  return (
    <div>
      <BrowserRouter >
      
        <Routes >
        <Route  element={<TestLayOut/>}>
        <Route path="/test"  element={<Test />}/>
        </Route>
        <Route  element={<LayOut/>}>
          <Route path="/" element={<Home/>} />
          <Route path="/contact-us" element={<ContactUs/>} />
          <Route path="/project" element={<Project/>} />
          <Route path="/learning" element={<Learning/>} />
          <Route path="/todos" element={<Todos/>} />
          <Route path="/todos" element={<GridLoader/>} />



           
        </Route>
        </Routes>
      </BrowserRouter>

    </div>
  )
}

export default App
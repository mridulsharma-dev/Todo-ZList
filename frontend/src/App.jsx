import React from "react";
import NavBar from "./components/NavBar";
import { Routes,Route } from "react-router-dom";
import AddTask from "./components/AddTask";
import List from "./components/list";
import UpdateTask from "./components/updatetask";
import SignUp from "./components/signup";
import Login from "./components/login";
import Protected from "./components/protected";
function App(){
  return<>
  <NavBar/>
  <Routes>
    <Route path="/" element={<Protected><List/></Protected>}></Route>
    <Route path="/add" element={<Protected><AddTask/></Protected>}></Route>
    <Route path="/update/:id" element={<UpdateTask/>}></Route>
    <Route path="/signup" element={<SignUp/>}></Route>
    <Route path="/login" element={<Login/>}></Route>
    <Route path="/logout" element={<h1>hello</h1>}></Route>




  </Routes>
  </>
}
export default App
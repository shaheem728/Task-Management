import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Outlet ,Navigate} from 'react-router-dom'
import Register from './pages/Auth/Register'
import Login from './pages/Auth/Login'
import NewTask from './components/NewTask'
import TodoList from './components/TodoList'
import { ToastContainer } from 'react-toastify';
import UseProvider from './context/useContext';
function App() { 
 
  return (
    <UseProvider>
    <Router>
      <Routes>
        <Route path='/' element={<Register/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/newTask' element={<NewTask/>}/> 
        <Route path='/todoList' element={<TodoList/>}/> 
      </Routes>
    </Router>
    <ToastContainer />
    </UseProvider>
  )
}

export default App

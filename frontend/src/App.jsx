import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Outlet ,Navigate} from 'react-router-dom'
import Register from './pages/Auth/Register'
import Login from './pages/Auth/Login'
import NewTask from './components/NewTask'
import TodoList from './components/TodoList'
import { ToastContainer } from 'react-toastify';
import UseProvider from './context/useContext';
import NotFound from './components/NotFound'
function App() { 
 
  return (
    <UseProvider>
    <Router>
      <Routes>
        <Route path='/' element={<Register/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/newTask' element={<NewTask/>}/> 
        <Route path='/todoList' element={<TodoList/>}/>
        {/* Catch-all route for 404 */}
        <Route path="*" element={<NotFound />} /> 
      </Routes>
    </Router>
    <ToastContainer />
    </UseProvider>
  )
}

export default App

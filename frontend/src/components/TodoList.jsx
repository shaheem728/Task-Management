import React, { useContext } from "react";
import { assets } from "../assets/assets";
import CheckBox from "./Input/CheckBox";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "./layout/DashboardLayout";
// import axiosInstance from '../../utils/axiosInstance'
// import { API_PATHS } from '../../utils/apiPaths'
import { UseContext } from '../context/useContext'
const TodoList = () => {
  const {task} = useContext(UseContext)
  const navigate = useNavigate();
  const handleClick = () => {
    navigate("/newTask"); 
  };
   
  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold m-4">Today</h1>
      {task.length === 0 ? (
        <p>No tasks available</p>
      ) : ( 
       task.map((t) => (
        <div key={t._id}  className="mx-5 h-12 flex items-center rounded-lg px-3 space-x-2"
        style={{ background: t.color }}
        >
        <CheckBox id={t._id} status={t.status} />
        <img src={assets.book} className="h-5" alt="book" />
        <h3 className="font-semibold">{t.title}</h3>
      </div>
        ))
      )}
      
   
      <button onClick={handleClick} className="absolute bottom-10 right-10 z-10 rounded-4xl shadow-xl/30   bg-[#F8F9FA] w-12 h-12 flex justify-center items-center">
       <img src={assets.add} alt="" className='w-4' />
      </button>
    </DashboardLayout>
  );
};

export default TodoList;

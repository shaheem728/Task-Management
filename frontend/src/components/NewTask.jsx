import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { assets, Colors, Days } from '../assets/assets';
import Input from './Input/Input';
import ColorSelector from './Input/ColorSelector';
import DaySelector from './Input/DaySelector';
import DashboardLayout from './layout/DashboardLayout';
import axiosInstance from '../utils/axiosInstance'
import { API_PATHS } from '../utils/apiPaths'
import { toast } from 'react-toastify';
import { IoToggleSharp } from "react-icons/io5";
const NewTask = () => {
  const navigate = useNavigate();

 const[title,setTitle] = useState(''); 
 const[describtion,setDescribtion] = useState('');
 const [color, setColor] = useState('');
 const [selectedDay, setSelectedDay] = useState('');  
 //Handle New Task  Submit
    const handleSubmit = async (e) =>{
      e.preventDefault()
      try {
        const response = await axiosInstance.post(API_PATHS.TASKS.CREATE_TASK,{
          title,
          describtion,
          color,
        })
        if (response.status === 201) {
          navigate('/todoList');
        }
      }catch(error){
       if(error.response && error.response.data.message){
        toast(error.response.data.message)
       }else{
        toast("Something went wrong . please try again")
       }
      }
    }  
  return (
    <DashboardLayout>
    <div className='flex items-center'>
    <h1 className='text-2xl font-bold m-4'>New Task</h1>
    <img src={assets.emoji} alt='emoji' className='w-6' />
    </div>
    <form onSubmit={handleSubmit} className='mx-3.5 relative '>
      <Input 
         style='input-task'
         value={title}
         onChange={(e)=>setTitle(e.target.value)}
         placeholder='Name your new task'
         type="text"
         />
      <Input 
         style='input-task'
         value={describtion}
         onChange={(e)=>setDescribtion(e.target.value)}
         placeholder='Describe your new task'
         type="text"
         />
         <h3 className='text-[20px] text-gray-600 font-bold mt-2'>Card Color</h3>
         <div className='flex lg:flex-row lg:flex-nowrap flex-wrap  items-center'
         >
           {Colors.map((c) => (
                    <ColorSelector
                    key={c.value}
                    value={c.value}
                    isSelected={color === c.value }
                    onSelect={setColor}
                    />
                ))}
         </div>
         <div className='mt-3 mx-3  w-auto   shadow-xl/30 rounded-xl pt-3'>
         <h3 className='text-[20px] text-gray-600 font-bold my-2 ml-9 '>Repeat</h3>
         <div className='flex lg:flex-row lg:flex-nowrap flex-wrap  justify-between '>
           {/* flex 1 */}
          <div className='basis-sm lg:w-auto w-[50%] lg:ml-9'>
            <div className='flex  justify-between'>
            <h5 className='text-lg text-gray-500'>Set a cycle for your task</h5>
            <IoToggleSharp size={25} />
            </div>
            <hr className='text-gray-600'/>

            <div className="inline-flex justify-evenly bg-gray-300 w-full rounded-4xl my-2 shadow-xs" role="group">
              <button type="button" className="reapet-button focus:rounded-full rounded-s-full  ">
                Daily
              </button>
              <button type="button" className="focus:rounded-full reapet-button">
                Weekly
              </button>
              <button type="button" className="reapet-button rounded-e-full  focus:rounded-full  ">
                Monthly
              </button>
            </div>

            <hr className='text-gray-600'/>
                 <div className='flex lg:flex-row lg:flex-nowrap flex-wrap items-center'>
               {Days.map((days) => (
                    <DaySelector
                    key={days.value}
                    value={days.value}
                    isSelected={selectedDay === days.value}
                    onSelect={setSelectedDay}
                    />
                ))}
                </div>
            <hr className='text-gray-600'/>
            <div className='flex justify-between my-3 '>
              <h3>Repeat</h3>
              <h3>Every Week {`>`}</h3>
            </div>
            <hr className='text-gray-600 my-3 mb-10'/>
          </div>
          {/* flex 2 */}
          <div className='basis-md lg:w-auto w-[50%] lg:mr-20'> 
            <h5 className='text-lg text-gray-500'>Set a tag for your task</h5>
            <hr className='text-gray-600 mb-2'/>
            <div className='flex items-center space-x-2'>
            <div className='tag'>Daily Routine</div>
            <div className='tag'>Add More +</div>
            <div className='tag'>Study Routine</div>
            </div>
          </div>
          </div>
         </div>
    <button type='submit' className="absolute lg:-bottom-20 right-10 z-10 rounded-4xl shadow-xl/30   bg-[#F8F9FA] w-12 h-12 flex justify-center items-center">
    <img src={assets.check} alt="" className='w-5' />
    </button>
    </form>
    
    </DashboardLayout>
  )
}

export default NewTask

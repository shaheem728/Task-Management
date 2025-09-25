import React, { useContext } from 'react'
import { assets } from '../../assets/assets'
import { Link } from 'react-router-dom'
import { UseContext } from '../../context/useContext'
import CalendarComponent from '../CalendarComponent'
const DashboardLayout = ({children}) => {
  const {task} =  useContext(UseContext)
  return (
  <div className="flex lg:flex-row flex-col">
    {/* first section */}
  <div className="basis-sm h-screen border-r border-slate-400 ">
   <Link to='/todoList' className='ml-7 mt-3 flex h-20  w-auto  items-center '>
          <img className='h-11/12' src={assets.logo}/>
          <h1 className='text-black top-5 ml-1 font-bold text-3xl  '>Listify</h1>
    </Link>
    <CalendarComponent/>
    <div className='px-5 mt-5'>
      <div className='mx-2 mb-4'>
        <h5 className='font-bold'>Tasks</h5>
        <div className='ml-3 mt-2 px-3 w-full bg-[#F8F9FA] h-10 flex justify-between items-center'>
          <h4>Today</h4>
          <h4>{task.length}</h4>
        </div>
      </div>
      <div className='mx-2'>
        <h5 className='font-bold'>Lists</h5>
        <div className='ml-3 mt-2 px-3 w-full  h-10 flex justify-between'>
          <h4>Daily Routine</h4>
          <h4>1</h4>
        </div>
        <div className='ml-3 mt-2 px-3 w-full  h-10 flex justify-between'>
          <h4>Study</h4>
          <h4>1</h4>
        </div>
      </div>
      </div>
  </div>
   {/* second section */}
  <div className="basis-full h-screen ">
  <div className='h-15 pt-5  w-full  space-x-5 flex justify-end items-center pr-4 '>
    <img  className='w-5' src={assets.dark} alt='dark'/>
    <img  className='w-5' src={assets.notification} alt='notification'/>
    <img  className='w-8' src={assets.profile} alt='profile'/>
  </div>
  {children}
  </div>
</div>
  )
}


export default DashboardLayout

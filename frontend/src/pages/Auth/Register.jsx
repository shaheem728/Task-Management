import React, { useContext, useState } from 'react'
import { assets } from '../../assets/assets'
import AuthLayout from '../../components/layout/AuthLayout';
import Input from '../../components/Input/Input';
import { useNavigate } from 'react-router-dom'
import axiosInstance from '../../utils/axiosInstance'
import { API_PATHS } from '../../utils/apiPaths'
import { toast } from 'react-toastify';
const Register = () => {
    const[fullName,setFullName] = useState("");
    const[email,setEmail] = useState("");
    const[password,setPassword] = useState("");
    const[error,setError] = useState(null)
    const navigate = useNavigate()
    //Handle Registration Form Submit
    const handleSubmit = async (e) =>{
      e.preventDefault()
    try{
      const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER,{
        name:fullName,
        email,
        password,
      })
      const{token} = response.data;
      if(token){
        localStorage.setItem("token",token);
      }
        //Redirect 
      navigate('/todoList')
        
    }catch(error){
      if(error.response && error.response.data.message){
      toast(error.response.data.message)
      }else{
      toast("Something went wrong . please try again")
      }
    }
    }
  return (
    <AuthLayout>
   <div className='box-layout'>
   <h5 className='text-blue-500 font-bold text-2xl '>Register</h5>
   <p className='text-gray-800  text-sm my-2'>Welcome ! Sign in using your  social <br/> <span className='pl-2'>account or email to continue us</span> </p>
   <div className='flex gap-2 mt-4'>
    <img onClick={()=>navigate('/login')} src={assets.facebook_icon} className='h-10 cursor-pointer'/>
    <img onClick={()=>navigate('/login')}  src={assets.google_icon} className='h-10 cursor-pointer'/>
    <img onClick={()=>navigate('/login')}  src={assets.apple_icon} className='h-10 cursor-pointer'/>
   </div>
   <form onSubmit={handleSubmit} className='flex flex-col items-center mt-5'>
      <Input 
         style='input-box'
         value={fullName}
         onChange={(e)=>setFullName(e.target.value)}
         placeholder='Name'
         type="text"
         />
         <Input 
         style='input-box'
         value={email}
         onChange={(e)=>setEmail(e.target.value)}
         placeholder='Email'
         type="text"
         />
         <Input
         style='input-box' 
         value={password}
         onChange={(e)=>setPassword(e.target.value)}
         placeholder='Password'
         type="password"
         />
         <button type='submit' className='submit-button'>Register</button>
         </form>
   </div>
   </AuthLayout>
  )
}

export default Register

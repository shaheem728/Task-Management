import React, { useContext, useEffect, useState } from 'react'
import Input from '../../components/Input/Input';
import AuthLayout from '../../components/layout/AuthLayout';
import { assets } from '../../assets/assets';
import {  useNavigate } from 'react-router-dom'
import axiosInstance from '../../utils/axiosInstance'
import { API_PATHS } from '../../utils/apiPaths'
 import { toast } from 'react-toastify';
const Login = () => {
    const[email,setEmail] = useState("");
    const[password,setPassword] = useState("");
    const navigate = useNavigate()
    useEffect(()=>{
    const accessToken = localStorage.getItem('token');
    if(accessToken){
       navigate('/todoList')
    }
    },[])
   //Handle Login Form Submit
    const handleSubmit = async (e) =>{
      e.preventDefault()
      if(!password){
        toast("Please Enter the Password");
        return;
      }
      //Login Api Call
      try {
        const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN,{
          email,
          password
        })
        console.log("response=",response.data)
        const{token} = response.data
        if(token){
          localStorage.setItem('token',token)
          toast("Successfully login")
          navigate('/todoList')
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
   <AuthLayout>
   <div className='box-layout'>
   <h5 className='text-blue-500 font-bold text-2xl'>Login</h5>
   <p className='text-gray-800  text-sm indent-3 my-2'>Welcome back ! Sign in using your <br/> social  account or email to continue us</p>
   <div className='flex gap-2 mt-4'>
     <img onClick={()=>navigate('/')} src={assets.facebook_icon} className='h-10 cursor-pointer'/>
      <img onClick={()=>navigate('/')}  src={assets.google_icon} className='h-10 cursor-pointer'/>
      <img onClick={()=>navigate('/')}  src={assets.apple_icon} className='h-10 cursor-pointer'/>
   </div>
   <form onSubmit={handleSubmit} className='flex flex-col items-center mt-14'>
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
      <button type='submit' className='submit-button'>Login</button>
      </form>
   </div>
   </AuthLayout>
  )
}

export default Login

import { createContext,useState,useEffect } from "react";
import axiosInstance from '../utils/axiosInstance';
import { API_PATHS } from "../utils/apiPaths";
export const UseContext = createContext();

const UseProvider = ({children})=>{
    const [task,SetTask] = useState([])
    const getTasks =async()=>{
    try{
      const response = await axiosInstance(API_PATHS.TASKS.GET_TASKS)
      SetTask(response.data)
    }catch(error){
        console.log("Error fetching users",error)
      }
    }    
    useEffect(()=>{
        const accessToken = localStorage.getItem('token');
        if(accessToken){
           getTasks()
        }
    },[])
    return(
        <UseContext.Provider value={{task}}>
            {children}
        </UseContext.Provider>
    )
}

export default UseProvider
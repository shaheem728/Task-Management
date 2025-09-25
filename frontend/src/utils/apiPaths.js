export const BASE_URL =  'http://localhost:8800'

//utils/apiPaths.js
export const API_PATHS = {
    AUTH:{
        REGISTER:"/api/auth/register",//Register a new user
        LOGIN:"/api/auth/login",//Authenticate user  & return JWT Token
    },
    TASKS:{
        GET_TASKS:'/api/tasks/', //Get task 
        CREATE_TASK:"/api/tasks",//Create a new task
        UPDATE_TASK_STATUS:(taskId)=>`/api/tasks/${taskId}/status`,//Update Task_Status
    },
   

}
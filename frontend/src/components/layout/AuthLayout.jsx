import React from 'react'
import NavBar from '../NavBar'

const AuthLayout = ({children}) => {
  return (
    <>
     <NavBar/>
     <div className="flex justify-center items-center  h-screen w-full bg-[url('/background_line.png')] bg-no-repeat bg-[length:100vw_100vh] bg-center">
      {children}
     </div>
    </>
  )
}

export default AuthLayout

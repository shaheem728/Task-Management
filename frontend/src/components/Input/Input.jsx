import React,{useState} from 'react'
const Input = ({value,placeholder,type,onChange,style}) => {
  return (
    <>
        <div className={style}>
            <input
            type={type}
            placeholder={placeholder}
            className={`w-full outline-none border-b border-slate-500 ${style=='input-task'?'custom-input':''}`}
            value={value}
            onChange={(e)=>onChange(e)}/>
        </div>
    </>
  )
}

export default Input
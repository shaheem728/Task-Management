import React from 'react'

const DaySelector = ({isSelected, onSelect,value }) => {
  return (
    <div className="flex flex-row mx-3 my-2">
      <span
        className={`rounded-full h-9 w-9 me-1 flex items-center justify-center border border-gray-300 text-gray-500 text-sm cursor-pointer ${isSelected ? 'bg-slate-400/60':''} `}
        onClick={()=> onSelect(value)}
          >
            {value}
      </span>
    </div>
  )
}

export default DaySelector

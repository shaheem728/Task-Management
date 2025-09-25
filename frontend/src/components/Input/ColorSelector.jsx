import React from 'react';


export default function ColorSelector({isSelected, onSelect,value }) {
  return (
    <div className="flex flex-row mx-4 mt-3">
     
      <span
        className={`rounded-full h-12 w-12 me-1 flex items-center justify-center cursor-pointer border-4 border-slate-300`}
        style={{
          backgroundColor: value,
        }}
        onClick={()=> onSelect(value)}
          >
        {isSelected && <span className='text-gray-500 font-bold'>✓</span>
}
      </span>
    </div>
  );
}


import React, { useState } from "react";
import { toast } from "react-toastify";
import axiosInstance from "../../utils/axiosInstance"; 
import { API_PATHS } from "../../utils/apiPaths";

const CheckBox = ({ id, status }) => {
  const [checked, setChecked] = useState(status);

  const handleSubmit = async () => {
    try {
      // Toggle checked state first
      const newStatus = !checked;
      setChecked(newStatus);

      // Call API with correct id
      const response = await axiosInstance.put(
        API_PATHS.TASKS.UPDATE_TASK_STATUS(id),
        { status: newStatus }
      );

      if (response.status === 200) {
        toast.success("Task status updated!");
      }
    } catch (error) {
      if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    }
  };

  return (
    <div
      onClick={handleSubmit}
      className={`w-6 h-6 flex items-center justify-center border-2 rounded cursor-pointer border-gray-400
        ${checked ? "bg-blue-500" : ""}`}
    >
      {checked && (
        <svg
          className="w-4 h-4 text-white"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M16.707 5.293a1 1 0 00-1.414 0L8 12.586 
               4.707 9.293a1 1 0 00-1.414 1.414l4 
               4a1 1 0 001.414 0l8-8a1 1 0 
               000-1.414z"
            clipRule="evenodd"
          />
        </svg>
      )}
    </div>
  );
};

export default CheckBox;

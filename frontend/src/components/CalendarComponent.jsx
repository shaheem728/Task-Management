import React, { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

const CalendarComponent = () => {
    const [date, setDate] = useState(new Date());
  return (
    <div  style={{ margin: "auto", width:'80%', textAlign: "center",marginTop:'30px' }}>
      <Calendar onChange={setDate} value={date} />
    </div>
  )
}

export default CalendarComponent

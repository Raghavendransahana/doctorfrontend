import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import Slideshow from "../componets/Slideshow";

const Appointment = () => {
  const { docId } = useParams();
  const { doctors } = useAppContext();
  const days=['SUN','MON','TUE','WED','THU','FRI','SAT']
  const [docInfo, setDocInfo] = useState(null);
  const[docSlts,setDocSlts]=useState([])
  const [slotIndex,setSlotIndex]=useState(0)
  const[slotTime,setSlotTime]=useState('')
  const fetchDocInfo = async () => {
    const docInfo = doctors.find((doc) => doc._id === docId);
    setDocInfo(docInfo);
    if (docInfo) {
      getAvailableSlots(); 
    }
    // console.log(docInfo);
  };
  const getAvailableSlots = async () => {
    setDocSlts([]);
    let today = new Date();
  
    for (let i = 0; i < 7; i++) {
      let currentDate = new Date();
      currentDate.setDate(today.getDate() + i);
  
      let endTime = new Date();
      endTime.setDate(today.getDate() + i);
      endTime.setHours(21, 0, 0, 0); // 9:00 PM
  
      if (today.getDate() === currentDate.getDate()) {
        currentDate.setHours(currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 10);
        currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0);
      } else {
        currentDate.setHours(10);
        currentDate.setMinutes(0);
      }
  
      let timeSlots = [];
  
      while (currentDate < endTime) {
        let formattedTime = currentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        timeSlots.push({
          dateTime: new Date(currentDate),
          time: formattedTime,
        });
  
        console.log(currentDate); // Optional: to see what's getting pushed
        currentDate.setMinutes(currentDate.getMinutes() + 30); // ✅ Fixed line
      }
  
      setDocSlts(prev => [...prev, timeSlots]);
    }
  };
  
  useEffect(() => {
    fetchDocInfo();
  }, [doctors, docId]);

  useEffect(()=>{
   console.log(docSlts)
  },[docSlts])
  return (
    <>
      {docInfo && (
        <div>
        <div className="flex-wrap md:flex-nowrap flex justify-start items-center">
          <div className="bg-primary rounded-3xl flex justify-center pr-12 items-center">
            <img src={docInfo.image} className="h-65 " alt="" />
          </div>

          <div className="border-[.2px] p-4 m-2 w-5/6 h-fit rounded-2xl">
            <p className="poppins-semibold p-3">{docInfo.name}</p>
            {/* <div className='flex justify-around items-center'> */}
            <div className="font-light">
              {docInfo.degree}-{docInfo.speciality}{" "}
              <span className="p-1 ml-1  border-[.2px] rounded-2xl">
                {docInfo.experience}
              </span>
              <p className="p-2 poppins-semibold">About</p>
              <p className="pt-1 pb-1">{docInfo.about}</p>
              <p>
                Appontment fees:{" "}
                <span className="font-medium">${docInfo.fees}</span>
              </p>
            </div>
           
          </div>
       
        


        </div>
        <div className="'sm-ml-72 sm-pl-4 mt-4 font-medium text-gray-700">
          <p>Booking Slots</p>
          <div className="flex gap-3 items-center w-full overflow-x-scrollmt-4">
            {
              docSlts.length&&docSlts.map((item,index)=>(
                <div onClick={()=> setSlotIndex(index)}className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${slotIndex === index ? 'bg-primary text-white':'border border-gray-200'}`} key={index}>
                  <p>{item[0] && days[item[0].dateTime.getDay()]}</p>
                  <p>{item[0] && [item[0].dateTime.getDate()]}</p>

                  <p></p> 
                  </div>
                
              ))
            }
          </div>
          <div className="flex items-center gap-3 w-full overflow-x-scroll mt-4">
            {docSlts.length && docSlts[slotIndex].map((item,idx)=>(
              <p onClick={()=>(setSlotTime(item.time))}
              className={`text-sm font-light flex-shirnk-0 px-5 py-2 rounded-full cursor-pointer ${item.time===slotTime?'bg-primary text-white':'text-gray-400 border border-gray-300'}`}
              key={idx}>
                {item.time.toLowerCase()}
              </p>
            ))}
          </div>
          <button className="bg-primary text-white font-light text-xs p-3 rounded-full mt-10">
            Set Appointment
          </button>
          <Slideshow speciality={docInfo.speciality}/>
        </div>
        </div>
      )}
    </>
  );
};

export default Appointment;

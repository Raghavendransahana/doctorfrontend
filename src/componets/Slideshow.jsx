
import React, { useState } from "react";
import { doctors } from "../assets/assets_frontend/assets";
import { useNavigate } from "react-router-dom";
const Slideshow = ({speciality}) => {
    const nav=useNavigate();

  return(  
  
  <>
  <div className=" flex text-center justify-center items-center ">
    <div>
<p className="text-2xl">Related Doctors</p>
<p className="font-light">Navigate to the doctors we trust❤️</p></div>

  </div>
  <div className='justify-center items-center grid grid-cols-2 md:grid-cols-5 '>
    {doctors.filter(itm => itm.speciality===speciality).map((itm,idx)=>(
        <div onClick={()=>{nav(`/appointments/${itm._id}`); scrollTo(0,0)}} className='rounded-2xl border-[.2px] m-3 ml-0' key={idx}>
            <div className='bg-blue-200 hover:bg-violet-400 rounded-t-2xl'>
                <img src={itm.image} alt="" />
            </div>
            <div className='flex justify-start p-2 text-xs'>
                <div className='h-1 w-1 mt-[5.5px] ml-4 mr-2 bg-green-400 rounded-full' ></div>
                <p className='text-green-400'>Available</p></div>
                <div className='ml-4 mb-4'>
                    <p>{itm.name}</p>
                <p className='block text-xs '>{itm.speciality}</p>
                </div>
               
            
       </div>
    ))}
  </div>
  </>
  )
};

export default Slideshow;

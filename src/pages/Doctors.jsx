import React, { useState,useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAppContext } from '../context/AppContext';

const Doctors = () => {
  const {speciality} = useParams();
  const nav=useNavigate();
  const [fltrDoc,setFltrDoc]=useState([]);
  // console.log(speciality);
  const {doctors}=useAppContext();
  const arr=["General physician","Gynecologist","Dermatologist","Pediatricians","Neurologist","Gastroenterologist","Deselect"]
 const applyFltr =()=> {
  if(speciality){
    setFltrDoc(doctors.filter(doc=> doc.speciality === speciality))
  }
  else{
    setFltrDoc(doctors)
  }
 }
useEffect(() => {
applyFltr()
}, [doctors,speciality])

   return (
  
    <div className='flex justify-between items-start'>
      <div >
      <p className='text-xs'>Browse through the doctors specialist</p>
      <div>
       {arr.map((itm,idx)=> (
  
      <p onClick={()=>nav(`/doctors/${itm}`)}className="bg-text p-2 border-[.2px] m-5 rounded" key={idx} >{itm}</p>
))}
      </div>
      </div>
      <div className='justify-between items-center grid grid-cols-2 md:grid-cols-5 '>
  {fltrDoc.map((itm,idx)=>(
    
            <div onClick={()=>nav(`/appointments/${itm._id}`)} className='rounded-2xl border-[.2px] m-3 ml-0' key={idx}>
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
    </div>
 
  )
}

export default Doctors

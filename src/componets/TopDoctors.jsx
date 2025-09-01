import React, { useContext } from 'react'
import { useAppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom'

const TopDoctors = () => {
    const navigate=useNavigate();
    const {doctors}=useAppContext();
  return (
    <div className='mt-10 '>
    <div className='text-center'> <h1 className='text-2xl '>Top Doctors to Book</h1>
    <p className='mt-3'>Simply browse through our extensive list of trusted doctors</p></div>
     
      <div className='justify-between items-center grid grid-cols-2 md:grid-cols-5 '>
        {doctors.slice(0,10).map((itm,idx)=>(
            <div onClick={()=>navigate(`/doctors/${itm.speciality}`)} className='rounded-2xl border-[.2px] m-3 ml-0' key={idx}>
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
      <div className=' flex justify-center items-center'>
      <button onClick={()=> {navigate('/doctors'); scrollTo(0,0)}} className='bg-blue-50 text-gray-600 px-12 py-3 rounded-full mt-10'> More</button>
      </div>
    </div>
  )
}

export default TopDoctors

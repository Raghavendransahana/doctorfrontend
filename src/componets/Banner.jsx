import React from 'react';
import { assets } from '../assets/assets_frontend/assets';
import { useNavigate } from 'react-router-dom';

const Banner = () => {
    const nav=useNavigate();
  return (
    <div className='flex flex-wrap md:flex-nowrap bg-primary mt-9 h-[332px] justify-around items-center rounded-2xl'>
      <div>
        <p className='text-3xl font-extrabold text-white'>Book Appointment</p>
        <p className='text-3xl font-semibold text-white mt-4'>
          with 100+ Trusted Doctors
        </p>
        <button onClick={()=> nav('/login')} className='bg-white text-text2 p-2 rounded-2xl mt-6 py-2 text-xs px-7'>
          Create Account
        </button>
      </div>
      <div>
        <img className='hidden md:block h-96 pb-6' src={assets.appointment_img} 
        
        alt="Appointment Illustration" />
      </div>
    </div>
  );
};

export default Banner;

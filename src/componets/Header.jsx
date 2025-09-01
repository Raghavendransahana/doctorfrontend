import React from "react";
import { assets } from "../assets/assets_frontend/assets";

const Header = () => {
  return (
    <div className="bg-primary flex flex-wrap md:flex-nowrap  justify-between items-center rounded-2xl text-white px-9">
      <div className="w-3/4 gap-4 ">
        <p className="text-2xl poppins-extrabold  text-white mt-19">
          Book Appoinment <br />  With trusted doctors
        </p>
        <div className="flex justify-start mt-4 items-center">
            <img src={assets.group_profiles} className="h-10" alt="" />
             <p className="text-xs ml-4">Simply browse through our extensive list of trusted doctors, <br />
            schedule your appointment hassle-free.</p>
        </div>
        <div className="bg-white w-fit p-3 mt-7 rounded-full mb-10 ">
        <a className="flex justify-between items-center" href="#spes">
            <p className="text-xs bg-text2">Book Appointment </p>
            <img className="ml-2 " src={assets.arrow_icon } alt="" />
        </a>
        </div>
      </div>
      <div><img className="hidden md:block w-3/4 h-3/4 md:ml-0 ml-9 "src={assets.header_img} alt="" /></div>
    </div>
  );
};

export default Header;

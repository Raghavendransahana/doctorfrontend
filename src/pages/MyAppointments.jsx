import React from "react";
import { useAppContext } from "../context/AppContext";
import { assets } from "../assets/assets_frontend/assets";

const MyAppointments = () => {
  const { doctors } = useAppContext();
  console.log(doctors);
  const date= Date.toLocaleString();
  console.log(date);
  
  return (
    <div>
      {doctors.slice(0, 3).map((itm, idx) => (
        <>
        <div key={idx} className="flex-wrap md:flex-nowrap flex md:justify-between justify-center items-center">
          <div className="m-3 flex justify-start items-start">
            <div className=" bg-blue-100 h-55 w-45 m-4">
              <img className="h-55 w-45" src={itm.image} alt="" />
            </div>
            <div className="m-3">
              <p className="mb-0 text-3xl">{itm.name}</p>
              <p className="text-stone-500 ml-3 mb-3">{itm.speciality}</p>
              <p>Address</p>
              <p className="text-gray-600 mb-4">{itm.address.line2}</p>
              <p >Date&Time</p>
              <p className="text-gray-600">25,July,2024 |8:30</p>
              <p></p>
            </div>
          </div>
          <div className="flex flex-col m-5 space-y-2">
            <button className="bg-text2 hover:text-white border rounded-2xl p-2 px-6  hover:bg-green-800 transition-all duration-300">Pay here</button>
            <button className="bg-text2 hover:text-white border rounded-2xl p-2 px-6  hover:bg-red-800 transition-all duration-300">Cancel Appointmet</button>

          </div>
           
        </div>
        <hr />
     </>
      ))}
      
    </div>
  );
};

export default MyAppointments;

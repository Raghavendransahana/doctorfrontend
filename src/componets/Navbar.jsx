import React from "react";
import { assets } from "../assets/assets_frontend/assets";
import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
const Navbar = () => {
  const navigate=useNavigate();
  const [showMenu, setshowMenu] = useState(false);
  const [token,setToken]=useState(true);
  const[act,setAct]=useState(false)
  return (
    <div className="flex items-center justify-between text-sm py-4 mb-5 border-b border-b-gray-400">
      <div>
        <img className="w-44 cursor-pointer" src={assets.logo} alt="" />
      </div>
      <div className="hidden md:flex items-start justify-between gap-5 font-medium ">
        <ul>
          <NavLink
            to="/"
            className={({ isActive }) =>
              `py-1 block ${
                isActive
                  ? "p-4 text-white bg-primary rounded underline underline-offset-4 m-auto"
                  : ""
              }`
            }
          >
            Home
          </NavLink>
        </ul>
        <ul>
          <NavLink
            to="/doctors"
            className={({ isActive }) =>
              `py-1 block ${
                isActive
                  ? "p-4 text-white bg-primary rounded underline underline-offset-4 m-auto"
                  : ""
              }`
            }
          >
            All doctors
          </NavLink>
        </ul>
        <ul>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `py-1 block ${
                isActive
                  ? "bg-bg p-4 text-white bg-primary rounded underline underline-offset-4 m-auto"
                  : ""
              }`
            }
          >
            About
          </NavLink>
        </ul>
        <ul>
          <NavLink
            to="contact"
            className={({ isActive }) =>
              `py-1 block ${
                isActive
                  ? "p-4 text-white bg-primary rounded underline underline-offset-4 m-auto"
                  : ""
              }`
            }
          >
            Contact
          </NavLink>
        </ul>
      </div>
      <div >
        {token?
        <div className="flex items-center gap-2 cursor-pointer group relative ">
          
          <img
            className="w-8 rounded-full"
            src={assets.profile_pic } alt="" />
          <img 
          className="w-2.5"
          src={assets.dropdown_icon} alt="" />
          <div className="absolute top-0 right-0 pt-14 text-base  font-medium text-gray-600 z-20 hidden group-hover:block ">
            <div className="min-w-48 bg-stone-100 rounded flexvflex-col gap-4 p-4">
              <p onClick ={() => navigate('/myProfile')} className="bg-text cursor-pointer"> MyProfile</p> 
              <p onClick ={() => navigate('/myAppointment')} className="bg-text cursor-pointer">My Appointments</p>
              <p onClick={()=>setToken(false)} className="bg-text cursor-pointer"> Logout </p>
            </div>
          </div>
           </div>:
            
          <button onClick={()=>navigate('/login')}className="bg-primary text-white px-8 py-3 rounded-full font-light hidden md:block">Create Account</button>
        }
     
      </div>
      <img className="block md:hidden" onClick={()=>setAct(true)} src={assets.menu_icon} alt="" />
      {act&&
        <div className="md:hidden absolute top-16 left-0 w-full bg-white border-t border-gray-300 z-50 px-6 py-4 flex flex-col gap-4 ">
         <div className="hidden md:flex items-start justify-between gap-5 font-medium ">
        <ul>
          <NavLink
            to="/"
            className={({ isActive }) =>
              `py-1 block ${
                isActive
                  ? "p-4 text-white bg-primary rounded underline underline-offset-4 m-auto"
                  : ""
              }`
            }
          >
            Home
          </NavLink>
        </ul>
        <ul>
          <NavLink
            to="/doctors"
            className={({ isActive }) =>
              `py-1 block ${
                isActive
                  ? "p-4 text-white bg-primary rounded underline underline-offset-4 m-auto"
                  : ""
              }`
            }
          >
            All doctors
          </NavLink>
        </ul>
        <ul>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `py-1 block ${
                isActive
                  ? "bg-bg p-4 text-white bg-primary rounded underline underline-offset-4 m-auto"
                  : ""
              }`
            }
          >
            About
          </NavLink>
        </ul>
        <ul>
          <NavLink
            to="contact"
            className={({ isActive }) =>
              `py-1 block ${
                isActive
                  ? "p-4 text-white bg-primary rounded underline underline-offset-4 m-auto"
                  : ""
              }`
            }
          >
            Contact
          </NavLink>
        </ul>
      </div>
      
      </div>
      }
    </div>
  );
};

export default Navbar;

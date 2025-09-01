import React, { useState } from "react";
import { assets } from "../assets/assets_frontend/assets";

const myProfile = () => {
  const [userData, setUserData] = useState({
    name: "Sahana Raghavendran",
    image: assets.profile_pic,
    email: "sahanaraghav1010@gmail.com",
    phone: "95678902398",
    address: "Circle, Church Road, London",

    gender: "Female",
    dob: "2005-10-10",
  });
  console.log(userData.email);
  const [isEdit, setIsEdit] = useState(true);
  return (
    <div>
      <img src={userData.image} className="rounded-2xl" alt="" /> <br />
      {isEdit ? (
        <input
          className="w-[50%] font-light text-3xl mb-2"
          type="text"
          value={userData.name}
          onChange={(e) =>
            setUserData((prev) => ({ ...prev, name: e.target.value }))
          }
        />
      ) : (
        <p className="w-[50%] text-3xl mb-2 font-light ">{userData.name}</p>
      )}
      <hr />
      <p className=" text-stone-500 bg-text2">Contact Information</p><br />
      <div className="flex items-center mb-2">
        <span className="mr-2 font-semibold">Email:</span>
        {isEdit ? (
          <input
            className="w-[50%] font-light "
            type="email"
            value={userData.email}
            onChange={(e) =>
              setUserData((prev) => ({ ...prev, email: e.target.value }))
            }
          />
        ) : (
          <p className="font-light ">{userData.email}</p>
        )}
      </div>
      
      <div className="flex items-center">
        <span className="mr-2 font-semibold">Phone:</span>
        {isEdit ? (
          <input
            className="w-[50%] font-light "
            type="number"
            value={userData.phone}
            onChange={(e) =>
              setUserData((prev) => ({ ...prev, phone: e.target.value }))
            }
          />
        ) : (
          <p className="font-light ">{userData.phone}</p>
        )}
      </div>
      <div className="flex items-center">
        <span className="mr-2 font-semibold">Address:</span>
        {isEdit ? (
          <input
            className="w-[50%] font-light "
            type="address"
            value={userData.address}
            onChange={(e) =>
              setUserData((prev) => ({ ...prev, address: e.target.value }))
            }
          />
        ) : (
          <p className="font-light ">{userData.address}</p>
        )}
      </div>
      <br />
        <p className="bg-text2">Basic Informaton</p>
        <div className="flex items-center">
        <span className="mr-2 font-semibold">Gender:</span>
        {isEdit? <select
        value={userData.gender} 
        className="font-light "
         onChange={(e) =>
              setUserData((prev) => ({ ...prev, gender: e.target.value }))} > 
          <option value="Male">Male</option>
          <option value="Female">Female</option></select>:<p className="font-light ">{userData.gender}</p>
        }
        </div>
        <div className="flex items-center">
        <span className="mr-2 font-semibold">Birthday:</span>
        {isEdit ? (
          <input
            className="w-[50%] font-light"
            type="date"
            value={userData.dob}
            onChange={(e) =>
              setUserData((prev) => ({ ...prev, dob: e.target.value }))
            }
          />
        ) : (
          <p className="font-light ">{userData.dob}</p>
        )}
      </div>

      <div>
        {isEdit?<button className="bg-text2 p-2 text-xs border hover:bg-green-400 hover:text-white rounded-xl px-7 text-center mt-4" onClick={()=>setIsEdit(false)}>Save</button>:
                <button className="bg-text2 p-2 text-xs border  hover:bg-green-400 hover:text-white rounded-xl px-7 text-center mt-4"onClick={()=>setIsEdit(true)}>Edit</button>}
      </div>
          </div>
  );
}

export default myProfile;

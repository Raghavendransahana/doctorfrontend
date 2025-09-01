import React from 'react'
import { Link } from 'react-router-dom'
import { specialityData } from '../assets/assets_frontend/assets'
const Spes = () => {
  return (
    <div id="spes" className="text-center mt-12">
      <h1 className='text-3xl'>Find the Speciality</h1>
      <p className='mt-3'>Simply browse through our extensive list of trusted doctors,schedule your appointments hassel free</p>
      <div className='flex flex-wrap justify-between items-center'>
        {specialityData.map((itm,idx)=>(
            <div className='mt-14' key={idx}>
                <Link onClick={()=>scrollTo(0,0)} key={idx} to={`/doctors/${itm.speciality}`}>
                <img className="hover:scale-110 transform transition-transform duration-300 " src={itm.image} alt="" />
                {itm.speciality}
                </Link>
                </div>
        ))}
      </div>
    </div>
  )
}

export default Spes

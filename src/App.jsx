import React from 'react'
import {Route,Routes} from 'react-router-dom'
import Home from './pages/Home'
import Contact from './pages/Contact'
import About from './pages/About'
import Doctors from './pages/Doctors'
import Login from './pages/Login'
import MyAppoinments from './pages/MyAppointments'
import MyProfile from './pages/MyProfile'
import Appointment from './pages/Appointment'
import Navbar from './componets/Navbar'
import Footer from './componets/Footer'

const App = () => {
  return (
    <div className='m-4 sm:mx-[10%]'>
      {/* Hare Krishna */}
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/doctors" element={<Doctors/>}/>
        <Route path='/doctors/:speciality' element={<Doctors/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/myAppointment" element={<MyAppoinments/>}/>
        <Route path="/myProfile" element={<MyProfile/>}/>
        <Route path="/appointments/:docId" element={<Appointment/>}/>

      </Routes>
      <Footer/>
    </div>
  )
}

export default App

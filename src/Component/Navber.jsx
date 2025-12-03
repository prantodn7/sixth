import React, { useContext, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { assets } from '../assets/assets/assets_frontend/assets';
import { AuthContext } from './Farebase/AuthProvaider';
import logo from '../assets/assets/assets_frontend/upload_area.png'
const Navber = () => {
    const [menu, setMenu] = useState('menu')
    const [menubtn, setMenubtn] = useState(false)
    const { user } = useContext(AuthContext)
    return (
        <div className=' px-4 py-5 border-b'>
            <div className='flex justify-between items-center '>
                <Link to='/'><img className='w-48' src={assets.logo} alt="" /></Link>
                <div>
                    <ul className=' hidden md:flex items-center duration-300  gap-7'>
                        <li onClick={() => setMenu("home")} className={`${menu === "home" ? "border-b-2 border-[#3144f7] py-1 " : ''}  uppercase text-black font-medium text-sm cursor-pointer`}><Link>home</Link></li>
                        <li onClick={() => setMenu("alldoc")} className={`${menu === "alldoc" ? "border-b-2 border-[#6776fd]  py-1 " : ''} uppercase text-black font-medium text-sm cursor-pointer`}><Link to={'/alldoc'}>ALL DOCTORS</Link></li>
                        <li onClick={() => setMenu("about")} className={`${menu === "about" ? "border-b-2 border-[#6776fd]  py-1 " : ''} uppercase text-black font-medium text-sm cursor-pointer`}><Link to={'/about'}>about</Link></li>
                        <li onClick={() => setMenu("contact")} className={`${menu === "contact" ? "border-b-2 border-[#6776fd]  py-1" : ''} uppercase text-black font-medium text-sm cursor-pointer`}><Link to={'/contact'}>contact</Link></li>
                        <button className='border cursor-pointer font-medium text-xs rounded-full px-4 py-1 border-gray-300'>Admin Panel</button>
                    </ul>
                </div>
                <Link to={'/login'}><button className='  bg-[#6776fd] cursor-pointer text-white rounded-full py-3 px-7  '>Create account</button> </Link>
                
                <div className='flex items-center gap-2 group relative '>
                    <img src={logo} className='rounded-full w-7' alt="" />
                    <img src={assets.dropdown_icon} className='' alt="" />
                    <div className='absolute top-0 bottom-0 right-0 pt-16 hidden group-hover:block'>
                        <div className='bg-gray-100  p-3 w-42 space-y-1 z-20 font-medium text-gray-700 '>
                            <p onClick={() => setMenu("profile")} className={`${menu === "profile" ? "text-[#6776fd] " : ''} cursor-pointer`}><Link to='/profile'>My Profile</Link></p>
                            <p onClick={() => setMenu("appoinment")} className={`${menu === "appoinment" ? "text-[#6776fd]  " : ''} cursor-pointer`}><Link to='/appointment'>My Appointments</Link></p>
                            <p onClick={() => setMenu("logout")} className={`${menu === "logout" ? "text-[#6776fd]  " : ''} cursor-pointer`}>Logout</p>
                        </div>
                    </div>
                </div>
                <img onClick={() =>setMenubtn(true)} className='w-6 md:hidden cursor-pointer' src={assets.menu_icon} alt="" />
                
            </div>
            <div className={`${menubtn ? 'fixed border w-full bg-white h-full z-10' : 'h-0 w-0'} transition-all md:hidden right-0 top-0 overflow-hidden`}>
                    <div className='flex justify-between p-5'>
                        <img  className='w-36' src={assets.logo} alt="" />
                        <img onClick={() =>setMenubtn(false)} className='w-7' src={assets.cross_icon} alt="" />
                    </div>
                    <ul className='flex text-center my-10 flex-col justify-center gap-5'>
                        <NavLink onClick={()=>setMenubtn(false)} to={'/'}>Home</NavLink>
                        <NavLink onClick={()=>setMenubtn(false)} to={'/alldoc'}>All Dcotor</NavLink>
                        <NavLink onClick={()=>setMenubtn(false)} to={'/about'}>About</NavLink>
                        {/* <NavLink onClick={()=>setMenubtn(false)} to={'/contact'}>Contact</NavLink> */}
                    </ul>
                </div>
        </div>
    );
};

export default Navber;
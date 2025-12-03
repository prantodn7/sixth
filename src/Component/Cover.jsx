import React from 'react';
import { assets } from '../assets/assets/assets_frontend/assets';

const Cover = () => {
    return (
        <div>
            <div className='max-w-[1520px] mt-5 bg-[#4454e9] bg-cover rounded-xl md:flex items-center '>
                <div className=''>
                    <div className=' p-10 md:p-20 space-y-3'>
                        <h2 className='text-white text-3xl md:text-5xl font-semibold py-2'>Book Appointment <p className='py-1'></p>
                            With Trusted Doctors</h2>
                        <div className='md:flex items-center gap-2 space-y-3'>
                            <img src={assets.group_profiles} className='w-30' alt="" />
                            <p className='text-white text-base'>Simply browse through our extensive list of trusted doctors, schedule your appointment hassle-free.</p>
                        </div>
                       <a href="#speciality"><button className='px-7 py-3 flex items-center bg-white rounded-full text-base gap-2 text-gray-600 cursor-pointer'>Book appoinment <img className='w-3' src={assets.arrow_icon} alt="" /></button></a> 
                    </div>
                </div>
               <div className='ms:w-1/2 relative'>
                 <img className='px-10 md:pt-10  w-full bottom-0 h-auto rounded-lg' src={assets.header_img} alt="" /> 
               </div>
            </div>
        </div>

    );
};

export default Cover;
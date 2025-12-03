import React from 'react';
import { assets } from '../assets/assets/assets_frontend/assets';

const Book = () => {
    return (
        <div className='mt-10'>
            <div className='bg-[#6776fd] bg-cover rounded-xl md:flex justify-between md:h-[380px]'>
                <div className='space-y-4  p-7 md:p-14 my-auto'>
                   <p className='text-2xl md:text-5xl font-bold text-white'>Book Appointment</p>
                   <p className='text-2xl md:text-5xl font-bold text-white'>With 100+ Trusted Doctors</p>
                   <button className='  bg-white cursor-pointer text-gray-600 rounded-full py-3 px-7  '>Create account</button>
                </div>
                 <img className='hidden md:flex  px-10 ' src={assets.appointment_img} alt="" />
            </div>
        </div>
    );
};

export default Book;
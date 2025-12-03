import React from 'react';
import { assets } from '../assets/assets/assets_frontend/assets';

const Contact = () => {
    return (
        <div className='my-16'>
             <h2 className='text-gray-600 text-2xl text-center'>CONTACT <span className='text-black font-medium'>US</span></h2>
            <div className='my-10 md:flex justify-center items-center gap-5 space-y-10 md:space-y-0'>
               <img className='md:w-[360px]' src={assets.contact_image} alt="" />
               <div className='space-y-5'>
                  <h2 className='text-lg font-medium'>OUR OFFICE</h2>
                  <p className='text-gray-500 text-sm'>00000 Willms Station <br />Suite 000, Washington, USA</p>
                  <div>
                     <p className='text-gray-500 text-sm'>Tel: (000) 000-0000</p>
                     <p className='text-gray-500 text-sm'>Email: greatstackdev@gmail.com</p>
                  </div>
                  <h2 className='text-lg font-medium'>CAREERS AT PRESCRIPTO</h2>
                     <p className='text-gray-500 text-sm'>Learn more about our teams and job openings.</p>
                     <button className='border text-sm font-light py-3 px-6 text-black bg-white hover:text-white hover:bg-black'>Explore Jobs</button>
               </div>
            </div>
        </div>
    );
};

export default Contact;
import React from 'react';
import { assets } from '../assets/assets/assets_frontend/assets';

const About = () => {
    return (
        <div className='my-16'>
            <h2 className='text-gray-600 text-2xl text-center'>ABOUT<span className='text-black font-medium'>US</span></h2>
            <div className='my-10 md:flex justify-start items-center gap-10 space-y-10 md:space-y-0'>
                <img className='md:w-[360px]' src={assets.about_image} alt="" />
                <div className='space-y-7 w-1/2'>
                    <p className='text-sm text-gray-700'>Welcome to Prescripto, your trusted partner in managing your healthcare needs conveniently and efficiently. At Prescripto, we understand the challenges individuals face when it comes to scheduling doctor appointments and managing their health records.</p>
                    <p className='text-sm text-gray-700'>Prescripto is committed to excellence in healthcare technology. We continuously strive to enhance our platform, integrating the latest advancements to improve user experience and deliver superior service. Whether you're booking your first appointment or managing ongoing care, Prescripto is here to support you every step of the way.</p>
                    <h2 className='font-semibold text-lg text-gray-800'>Our Vision</h2>
                    <p className='text-sm text-gray-700'>Our vision at Prescripto is to create a seamless healthcare experience for every user. We aim to bridge the gap between patients and healthcare providers, making it easier for you to access the care you need, when you need it.</p>
                </div>
            </div>
            <div>
                <h2 className='text-gray-600 text-2xl text-start'>WHY<span className='text-black font-medium'>CHOOSE US</span></h2>
                <div className='md:flex justify-center mt-5  '>
                    <div className=' border border-gray-200 p-14  space-y-5 group hover:bg-[#6776fd] '>
                        <h2 className='font-medium text-base text-gray-800 group-hover:text-white '>EFFICIENCY:</h2>
                        <p className='text-sm text-gray-700 group-hover:text-white'>Streamlined appointment scheduling that fits into your busy lifestyle.</p>
                    </div>
                   <div className='border border-gray-200 p-14 space-y-5 group hover:bg-[#6776fd]'>
                        <h2 className='font-medium text-base text-gray-800 group-hover:text-white'>CONVENIENCE:</h2>
                        <p className='text-sm text-gray-700 group-hover:text-white'>Access to a network of trusted healthcare professionals in your area.</p>
                    </div>
                   <div className='border border-gray-200 p-14 space-y-5 group hover:bg-[#6776fd]'>
                        <h2 className='font-medium text-base text-gray-800 group-hover:text-white'>PERSONALIZATION:</h2>
                        <p className='text-sm text-gray-700 group-hover:text-white'>Tailored recommendations and reminders to help you stay on top of your health.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
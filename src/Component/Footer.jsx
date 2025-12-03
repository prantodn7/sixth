import React from 'react';
import { assets } from '../assets/assets/assets_frontend/assets';

const Footer = () => {
    return (
        <footer className='mt-20'>
            <div className='md:flex justify-between py-20'>
                <div className='max-w-[480px] space-y-5'>
                    <img src={assets.logo} className='w-48' alt="" />
                    <p className='text-gray-500 text-sm'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
                </div>
                <div className='space-y-5'>
                    <h2 className='text-xl font-medium'>COMPANY</h2>
                    <ul className='text-gray-500 text-sm'>
                        <li>Home</li>
                        <li>About us</li>
                        <li>Delivery</li>
                        <li>Privacy policy</li>
                    </ul>
                </div>
                <div className='space-y-5' >
                    <h2 className='text-xl font-medium'>GET IN TOUCH</h2>
                    <ul className='text-gray-500 text-sm'>
                        <li>+0-000-000-000</li>
                        <li>greatstackdev@gmail.com</li>
                    </ul>
                </div>
            </div>
            <hr className='text-gray-300' />
            <p className='py-5 text-sm text-center'>
                Copyright 2024 @ Greatstack.dev - All Right Reserved. | Developed by <a href="https://fb.com/pranto" target="_blank" rel="noopener noreferrer" className='text-blue-600 hover:underline'>Pranto</a>
            </p>
        </footer>
    );
};

export default Footer;
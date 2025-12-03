import React from 'react';
import { assets, specialityData } from '../assets/assets/assets_frontend/assets';
import { Link } from 'react-router-dom';

const Alldoctors = () => {
    return (
        <div id='speciality'>
            <div className='flex flex-col  justify-center max-w-[480px] mx-auto my-20'>
                <div className='text-center space-y-2 '>
                    <h2 className='text-3xl font-medium'>Find by Speciality</h2>
                    <p>Simply browse through our extensive list of trusted doctors, schedule your appointment hassle-free.</p>
                </div>
            </div>
            <div className='flex  items-center  overflow-scroll py-10 text-center max-w-[800px] gap-5 mx-auto '>
                {
                    specialityData.map((item, index) => (
                        
                            <Link to={`/alldoc/${item.speciality}`} className=' ml-5 flex  flex-col flex-shrink-0 hover:translate-y-[-16px] transition-all duration-500 cursor-pointer items-center w-16 md:w-24  ' key={index}>
                                <img className='' src={item.image} alt="" />
                                <p className='text-xs w-24 py-3  '>{item.speciality}</p>
                            </Link>
                        
                    ))
                }
            </div>
        </div>
    );
};

export default Alldoctors;
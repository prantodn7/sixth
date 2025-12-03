import React from 'react';
import { doctors } from '../assets/assets/assets_frontend/assets';
import { Link } from 'react-router-dom';

const Topdoc = () => {
    return (
        <div>
            <div className=' flex flex-col justify-center max-w-[480px] mx-auto my-20'>
                <div className='text-center space-y-2 '>
                    <h2 className='text-3xl font-medium'>Top Doctors to Book</h2>
                    <p>Simply browse through our extensive list of trusted doctors.</p>
                </div>
            </div>
            <div className='cursor-pointer grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 gap-y-7'>
                {
                    doctors.slice(0,10).map((item,index)=>(
                        <Link to={`/doc/${item._id}`} item={item} key={index}>
                             <div className='border rounded-xl   border-blue-100 hover:translate-y-[-10px] transition-all duration-500'>
                                 <img className='top-0 right-0 left-0 bg-indigo-50 rounded-t-xl' src={item.image} alt="" />
                                 <div className='px-3 py-5 space-y-1'>
                                   <div className='flex items-center gap-2'>
                                     <div className='w-2 h-2 rounded-full bg-green-500 flex'></div>
                                     <p className='text-green-500 text-base font-medium'>Available</p>
                                   </div>
                                    <p className='text-xl font-medium '>{item.name}</p>
                                    <p  className='text-sm text-gray-500'>{item.speciality}</p>
                                 </div>
                             </div>
                        </Link>
                    ))
                }
            </div>
        </div>
    );
};

export default Topdoc;
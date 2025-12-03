import React, { useState } from 'react';
// import assets from '../assets/assets/assets_frontend/assets'
import pic from '../assets/assets/assets_frontend/profile_pic.png'
import profile from '../assets/assets/assets_frontend/upload_area.png'

const Myprofile = () => {
    const [userDate, setUserData] = useState({
        name: "Edward Vincent",
        Image: pic,
        email: 'prantodn358@gmail.com',
        phone: '01533110537',
        address: {
            line1: '57th Cross,Richmond',
            line2: 'Circle, Chuch Road, Road'
        },

        gender: 'Male',
        dob: '2000-01-20'

    })
    const [isEdit, setisEdit] = useState(false)
    return (
        <div className='max-w-lg flex flex-col gap-2 text-sm'>
            <img className='w-36 rounded' src={pic} alt="" />
            {
                isEdit ?
                    <input className='bg-gray-50 text-3xl font-medium max-w-48 mt-4' type="text" onChange={e => setUserData(prev => ({ ...prev, name: e.target.value }))} /> :
                    <p className='font-medium text-3xl text-neutral-800 mt-4'>{userDate.name}</p>
            } 
            <hr className='bg-zinc-400 h-0.5 border-none' />
            <div>
                <p className='uppercase text-neutral-500 underline mt-3'>Contact Information</p>
                <div className='grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700'>
                    <p>Email id:</p>
                    <p>{userDate.email}</p>
                    <p>Phone:</p>
                    {
                        isEdit ?
                            <input type="text" className='border border-gray-300 max-w-48 rounded py-1' onChange={e => setUserData(prev => ({ ...prev, phone: e.target.value }))} />
                             :
                            <p>{userDate.phone}</p>
                    }
                    <p>Address:</p>
                    {
                        isEdit ?
                            <p> <input type="text" className='border border-gray-300 rounded py-1'  onChange={(e) => setUserData(prev => ({ ...prev, address: e.target.value}))} />
                                <br />
                                <input type="text"  onChange={(e) => setUserData(prev => ({ ...prev, address: e.target.value }))} />
                            </p>
                            :
                            <p>
                                {userDate.address.line1}
                                <br />
                                {userDate.address.line2}
                            </p>
                    }
                </div>
            </div>
            <div >
                <div>
                    <p className='uppercase text-neutral-500 underline mt-3'>Basic Information</p>
               <div className='grid grid-cols-[1fr_2.5fr] gap-y-2.5 mt-3 text-neutral-700'>
                 <p>Gender:</p>
                {
                    isEdit ?
                        <select onChange={(e) => setUserData(prev => ({...prev, gender: e.target.value}))}>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                        </select> :
                        <p>{userDate.gender}</p>
                }
                <p>Birthday:</p>
                {
                    isEdit ? <input type='date' onChange={(e) => setUserData(prev =>({...prev, dob: e.target.value}))} /> : <p>{userDate.dob}</p>
                }
               </div>
            </div>
            <div>
                
                </div>
                {
                    isEdit
                    ? <button className='mt-10 bg-indigo-500 text-white py-2 px-7 rounded cursor-pointer' onClick={()=>setisEdit(false)}>Save Information</button>
                    : <button className='mt-10 bg-indigo-500 text-white py-2 px-7 rounded cursor-pointer' onClick={()=>setisEdit(true)}>Edit</button>
                }
            </div>
        </div>
    );
};

export default Myprofile;
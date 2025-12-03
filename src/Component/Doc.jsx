import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Doctorscon } from './Doccontext';
import { assets } from '../assets/assets/assets_frontend/assets';
import { experimentalSetDeliveryMetricsExportedToBigQueryEnabled } from 'firebase/messaging/sw';
import Relateddoc from './Relateddoc';

const Doc = () => {
    const {_id} = useParams()
    console.log(_id)
    const {doctors} = useContext(Doctorscon)
    const dayweek = ['SUN', 'MON', 'TUE', 'WED', 'THU','FRI','SAT']
    const [docinfo,setDocinfo] = useState(null)
    const [docslot, setDcoslot] = useState([])
    const [slotidx, setslotidx] =useState(0)
    const [slottime,setSlottime] = useState('')

    
    const fetchInfo = async ()=>{
        const docinfos = doctors.find(doc => doc._id === _id)
        setDocinfo(docinfos)
        console.log(docinfos)
    }
    const getAvailableSlots = async () =>{
        setDcoslot([])
        let today = new Date()
        for(let i = 0; i<7; i++ ){
            let currentDate = new Date(today)
            currentDate.setDate(today.getDate() + i)

            let endtime = new Date()
            endtime.setDate(today.getDate() + i)
            endtime.setHours(21,0,0,0)
            if(today.getDate() === currentDate.getDate()){
                currentDate.setHours(currentDate.getHours() > 10 ? currentDate.getHours() + 1 :10)
                currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30: 0)
            }else{
                currentDate.setHours(10)
                currentDate.setMinutes(0)
            }
            let timeSlot = []
            while(currentDate < endtime){
                let formatttedTime = currentDate.toLocaleDateString([], {hour: '2-digit', minute: '2-digit'})
                 

                timeSlot.push({
                    datetime:new Date(currentDate),
                    time: formatttedTime
                })

                currentDate.setMinutes(currentDate.getMinutes() + 30)
            }
            setDcoslot(prec => ([...prec ,timeSlot]))
        }
    }
    
    useEffect(()=>{
        fetchInfo()
    },[doctors,_id])
    
    useEffect(()=>{
    getAvailableSlots()
    },[docinfo])
    
    useEffect(() =>{
        console.log(docslot)
    },[docslot])
    return docinfo && (
        <div className=' mt-5'>
            <div className=' md:flex  gap-5  '>
                <div className='  '>
                   <img src={docinfo.image} className=' bg-indigo-500 w-full md:w-86 rounded-xl' alt="" />
                </div>
                <div className='md:'>
                    <div className=' border border-gray-400 p-7 rounded-xl bg-white'>
                    <div className='flex gap-2 '>
                        <p className='text-3xl text-gray-800'>{docinfo.name}</p>
                        <img src={assets.verified_icon} className='w-5' alt="" />
                    </div>
                    <div className='flex items-center text-base text-gray-600 gap-2 '>
                        <p>{docinfo.degree}</p>
                        <p> - {docinfo.speciality}</p>
                        <p className='text-xs border border-gray-400 rounded px-1'>{docinfo.experience}</p>
                    </div>
                     <p className='text-base font-semibold text-gray-800'>About</p>
                     <p className='text-sm text-gray-700'>{docinfo.about}</p>
                     <p className='font-medium'>Appointment fee:$ {docinfo.fees}</p>
                </div>
                
                </div>
            </div>
             <div className=' md:ml-52 sm:pl-4 mt-4 font-medium text-gray-700'>
                    <p>Booking slots</p>
                     <div className=' flex gap-3 items-center w-full overflow-x-scroll  mt-4'>
                        {
                            docslot.length && docslot.map((item,index)=>(
                                <div onClick={()=> setslotidx(index)} className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${slotidx === index ? 'bg-indigo-500 text-white' : 'border border-gray-200'}`} key={index}>
                                   <p>{item[0] && dayweek[item[0].datetime.getDay()]}</p>
                                   <p>{item[0] && item[0].datetime.getDate()}</p>
                                </div>
                            ))
                        }
                     </div>
                     <div>
                        <div className=' flex items-center gap-3 w-full overflow-x-scroll  mt-4'>
                        {
                            docslot.length && docslot[slotidx].map((items,index) =>(
                                <div onClick={() => setSlottime(items.time)} className={`${items.time === slottime ? 'bg-indigo-500 text-white' : 'border border-gray-200'} py-2 text-sm font-light  px-5 rounded-full cursor-pointer text-gray-400 `} key={index}> <p>{items.time.toLowerCase()}</p>   </div>
                                
                            )) 
                        }
                     </div>
                     </div>
                     <button className='btn cursor-pointer bg-indigo-500 text-white py-2 px-5 rounded-full my-5 '>Book an appointment</button>
                 </div>
                 <Relateddoc _id={_id} speciality={docinfo.speciality}></Relateddoc>
        </div>
    );
};

export default Doc;
import React, { useContext, useEffect, useState } from 'react';
import { Link, Links, useNavigate, useParams } from 'react-router-dom';
import Doccontext, { Doctorscon } from './Doccontext';
import { experimentalSetDeliveryMetricsExportedToBigQueryEnabled } from 'firebase/messaging/sw';

const Alldoc = () => {
     const {speciality} = useParams()
     const [filterdoc,setfilterdoc] = useState([])
    console.log(speciality)
    const {doctors} = useContext(Doctorscon)
    const [menubar, setMenubar] = useState('general')
    const navigate = useNavigate()

    const applyFilter = () => {
        if(speciality){
           setfilterdoc(doctors.filter(doc => doc.speciality === speciality))
        }else{
            setfilterdoc(doctors)
        }
    }
    useEffect(()=>{
      applyFilter()
    },[doctors,speciality])
    return (
        <div>
            <p className='text-gray-600 py-5'>Browse through the doctors specialist.</p>
            <div className='md:flex justify-center gap-5'>
                <div  className='w-[320px] space-y-4 '>
                    <p onClick={()=> speciality === 'General physician' ? navigate('/alldoc') : navigate('/alldoc/General physician')} className={`${speciality === 'General physician'? 'bg-indigo-50 text-black' : '' } duration-200 border  border-gray-300 text-sm rounded-sm text-gray-600 py-1.5 px-3 cursor-pointer `}>General physician</p>
                    <p onClick={()=> speciality === 'Gynecologist' ? navigate('/alldoc') : navigate('/alldoc/Gynecologist')} className={`${speciality === 'Gynecologist'? 'bg-indigo-50 ' : '' }  border border-gray-300 text-sm rounded-sm text-gray-600 py-1.5 px-3   cursor-pointer `}>Gynecologist</p>
                    <p onClick={()=> speciality === 'Dermatologist' ? navigate('/alldoc') : navigate('/alldoc/Dermatologist')} className={`${speciality === 'Dermatologist'? 'bg-indigo-50 ' : '' } border  border-gray-300 text-sm rounded-sm text-gray-600 py-1.5 px-3 cursor-pointer `}>Dermatologist</p>
                    <p onClick={()=> speciality === 'Pediatricians' ? navigate('/alldoc') : navigate('/alldoc/Pediatricians')} className={`${speciality === 'Pediatricians'? 'bg-indigo-50 ' : '' } border  border-gray-300 text-sm rounded-sm text-gray-600 py-1.5 px-3 cursor-pointer `}>Pediatricians</p>
                    <p onClick={()=> speciality === 'Neurologist' ? navigate('/alldoc') : navigate('/alldoc/Neurologist')} className={`${speciality === 'Neurologist'? 'bg-indigo-50' : '' }  border  border-gray-300 text-sm rounded-sm text-gray-600 py-1.5 px-3 cursor-pointer `}>Neurologist</p>
                    <p onClick={()=> speciality === 'Gastroenterologist' ? navigate('/alldoc') : navigate('/alldoc/Gastroenterologist')} className={`${speciality === 'Gastroenterologist'? 'bg-indigo-50 ' : '' } border  border-gray-300 text-sm rounded-sm text-gray-600 py-1.5 px-3 cursor-pointer `}>Gastroenterologist</p>
                </div>
                <div className='cursor-pointer grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 gap-y-7'>
                    {
                        filterdoc.map((item,index)=>(
                            <Link to={`/doc/${item._id}`}>
                             <div className='border rounded-xl border-blue-100 hover:translate-y-[-10px] transition-all duration-500'>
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
        </div>
    );
};

export default Alldoc;
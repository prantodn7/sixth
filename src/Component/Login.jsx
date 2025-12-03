import React, { useEffect, useState } from 'react';

const Login = () => {
    const [state, setState] = useState('Sign Up')
    const [name, setName] = useState("")
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const onSubmitHandle = async (event) => {
        event.preventDefault()
        const user = {name,email,password}
        console.log(user)
        
    }
    return (
        <form onSubmit={onSubmitHandle} className='min-h-[80vh] flex items-center'>
            <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border  rounded-2xl border-zinc-300 text-sm shadow-lg'>
                <p className='text-2xl font-semibold'>{state === 'Sign Up' ? "Create Account" : "Login"}</p>
                <p>Please {state === 'Sign Up' ? "sign up" : "log in"} to book appointment</p>
                {
                    state === 'Sign Up' &&
                        
                        <div className=' w-full'>
                            <p>Full Name</p>
                            <input type="text" className='w-full border bborder-zinc-300 rounded p-2 my-2  ' onChange={(e) => setName(e.target.value)} value={name} />
                        </div> 
                }
                <div className=' w-full'>
                    <p>Email</p>
                    <input type="email" className='w-full border border-zinc-300 rounded p-2 my-2  ' onChange={(e) => setEmail(e.target.value)} value={email} />
                </div>
                <div className=' w-full'>
                    <p>Password</p>
                    <input type="password" className='w-full border border-zinc-300 rounded p-2 my-2  ' onChange={(e) => setPassword(e.target.value)} value={password} />
                </div>
                <button className='w-full bg-[#6776fd] py-2 rounded  text-white'>{state === 'Sign Up' ? "Create Account" : "Login"}</button>
                {
                    state === 'Sign Up' ? 
                    
                    <p>Already have an account?<span onClick={() =>setState('login')} className='text-[#6776fd] font-medium cursor-pointer'> Login here</span></p>
                    :<p>Create an new account? <span onClick={() =>setState('Sign Up')} className='text-[#6776fd] font-medium cursor-pointer'> Click here</span> </p>
                    
                    
                }
            </div>
        </form>
    );
};

export default Login;
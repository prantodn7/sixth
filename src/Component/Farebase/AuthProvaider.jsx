import React, { createContext, useEffect, useState } from 'react';
import app from './Farebase';
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword } from 'firebase/auth';

export const AuthContext = createContext(null)
const auth = getAuth(app)
const AuthProvaider = ({children}) => {
    const [user,setUser] = useState('')
    const [loading,setLoading] = useState(true)

    const signUp = (email,password) =>{
        setLoading(false)
        return createUserWithEmailAndPassword(auth,email,password)
    }
    const signIn = (email,password) =>{
        setLoading(false)
        return signInWithEmailAndPassword(auth,email,password)
    }
    useEffect(()=>{
        const unSubscribe = onAuthStateChanged(auth,crr =>{
            setUser(crr)
            setLoading(false)
        })
        return () =>{
            return unSubscribe()
        }
    },[])

    const authinfo ={
     user,
     loading,
     signUp,
     signIn
    }
    return (
       
        <AuthContext.Provider value={authinfo}>
           {children}
        </AuthContext.Provider>
    );
};

export default AuthProvaider;
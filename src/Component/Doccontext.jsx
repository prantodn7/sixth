import React, { createContext } from 'react';
import { doctors } from '../assets/assets/assets_frontend/assets';

export const Doctorscon = createContext()
const Doccontext = ({children}) => {
    const doc ={
        doctors
    }
    return (
        <Doctorscon.Provider value={doc}>
            {children}
        </Doctorscon.Provider>
    );
};

export default Doccontext;
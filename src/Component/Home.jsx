import React from 'react';
import Cover from './Cover';
import Book from './Book';
import Alldoctors from './Alldoctors';
import Topdoc from './Topdoc';

const Home = () => {
    return (
        <div>
            <Cover></Cover>
            <Alldoctors></Alldoctors>
            <Topdoc></Topdoc>
            <Book></Book>
            
        </div>
    );
};

export default Home;
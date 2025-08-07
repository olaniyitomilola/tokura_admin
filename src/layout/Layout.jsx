import React from 'react';
import Header from '../component/Header';
import Body from '../component/Body';

const Layout = () => {
    return (
        <div className="flex h-screen overflow-hidden select-none">
            <Header />
            <div className='flex flex-col removeScroll flex-1 overflow-hidden' >
                <Body />
            </div>
            
        </div>
    );
};

export default Layout;

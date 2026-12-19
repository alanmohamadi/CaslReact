import React from 'react'
import { useLocation } from 'react-router-dom';
import Login from '../../Login/page';

interface RootLayoutProps {
    children: React.ReactNode;
}


export default function RootLayout({ children }: RootLayoutProps) {
    const location = useLocation();
    return (
        <div className="flex min-h-screen flex-col">

            {location.pathname === '/login' ? (
                <>
                    <Login />

                </>
            ) : (
                <>
                    header
                    <main className='flex-1' >{children}</main>
                    footer
                </>)}



        </div>
    )
}


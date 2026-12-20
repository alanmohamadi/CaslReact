// import React from 'react'
// import { useLocation } from 'react-router-dom';
// import Login from '../../Login/page';

// interface RootLayoutProps {
//     children: React.ReactNode;
// }


// export default function RootLayout({ children }: RootLayoutProps) {
//     const location = useLocation();
//     return (
//         <div className="flex min-h-screen flex-col">

//             {location.pathname === '/Login' ? (
//                 <>
//                     <Login />

//                 </>
//             ) : (
//                 <>
//                     header
//                     <main className='flex-1' >{children}</main>
//                     footer
//                 </>)}



//         </div>
//     )
// }




import { Outlet } from "react-router-dom";
import Sidebar from "../../sidebar/page";

export default function RootLayout() {

    return (
        <div className="min-h-screen flex flex-col">

            <header className="bg-white shadow p-4">
                Header
            </header>

            <div className="flex flex-1">

                <Sidebar />

                <main className="flex-1 p-6 bg-gray-100">
                    <Outlet />
                </main>

            </div>

            <footer className="p-4 text-center">
                Footer
            </footer>

        </div>
    );
}

import React from 'react'

interface RootLayoutProps {
    children: React.ReactNode;
}


export default function RootLayout({ children }: RootLayoutProps) {

    return (
        <div className="flex min-h-screen flex-col">
            header
            <main className="flex-1">{children}</main>
            footer
        </div>
    )
}


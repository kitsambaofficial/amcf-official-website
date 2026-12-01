import type { Metadata } from 'next';
import './globals.css';
export const metadata:Metadata={title:'Allen Mutonyi Community Foundation | AMCF',description:'Empowering Communities. Transforming Lives. Education and community development at AMCF.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
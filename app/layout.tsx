import type { Metadata } from 'next';
import { Anton, Inter, Space_Mono } from 'next/font/google';
import './globals.css';
const display = Anton({ subsets:['latin'], weight:'400', variable:'--font-display' });
const sans = Inter({ subsets:['latin'], variable:'--font-sans' });
const mono = Space_Mono({ subsets:['latin'], weight:['400','700'], variable:'--font-mono' });
export const metadata: Metadata = { title:'VHYPE STUDIO — Disruption is an art form', description:'Independent creative direction studio. Film, branding, campaigns and culture.' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body className={`${display.variable} ${sans.variable} ${mono.variable}`}>{children}</body></html>; }

import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}','./components/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { paper:'#F8F8F6', ink:'#111111', acid:'#A3E635' }, fontFamily: { display:['var(--font-display)'], sans:['var(--font-sans)'], mono:['var(--font-mono)'] } } }, plugins: [] };
export default config;

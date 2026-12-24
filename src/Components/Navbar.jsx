import React, { useEffect, useState } from 'react'
import { navLinks } from '../data/data'
import { Menu, XIcon } from 'lucide-react'

const Navbar = () => {
    const [mobileOpen, setMobileOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    useEffect(()=> {
        const handdleScroll = () => {
            setScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handdleScroll);
        return () => window.removeEventListener("scroll", handdleScroll);
    }, [])

    return (
        <>
            <nav className={`fixed top-0 z-20 px-auto w-full transition-all duration-300 bg-transparent 
                ${scrolled ? 'bg-white/70 backdrop-blur-md' : 'bg-transparent'}`}>
                <div className='flex items-center justify-between font-medium py-4 mx-auto max-w-7xl'>
                    <a href='/'>
                        <img src='/assets/logo.svg' alt='logo' />
                    </a>
                    <div className='hidden md:flex items-center gap-10'>
                        {navLinks.map((link) => (
                            <a key={link.name} href={link.href} className='hover:text-zinc-600'>
                                {link.name}
                            </a>
                        ))}
                    </div>
                    <a href='$booking-process' className='hidden md:block transition bg-orange-500 p-3 pl-7 pr-7 cursor-pointer rounded-full text-white font-semibold hover:bg-orange-600'>
                        Book a table</a>
                    <button onClick={() => setMobileOpen(true)}
                     className='md:hidden bg-zinc-800 text-white p-2 rounded-md aspect-square '>
                        <Menu />
                    </button>
                </div>
            </nav>
            {/* Mobile navigation drawer */}
            <div className={`flex flex-col items-center justify-center p-8 fixed inset-0 bg-white/70 backdrop-blur-md
                z-40 transform transition-transform duration-300 ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className='flex flex-col items-center space-y-6 font-medium'>
                    {
                        navLinks.map((link) => (
                            <a key={link.name} href={link.href} className='text-2xl text-zinc-800 
                            hover:text-orange-500 transition' onClick={() => setMobileOpen(false) } 
                            >
                                {link.name}
                            </a>
                        ))
                    }
                    <button onClick={() => setMobileOpen(false) } className='bg-zinc-800 text-white p-2 rounded-md aspect-square'>
                        <XIcon />
                    </button>
                </div>
            </div>
        </>
    )
}

export default Navbar

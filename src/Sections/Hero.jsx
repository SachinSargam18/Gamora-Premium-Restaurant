import React from 'react'
import Animated from '../Components/Animated'
import { Star } from 'lucide-react'

const avatars = [
    "/assets/user-1.jpeg",
    "/assets/user-2.jpeg",
    "/assets/user-3.jpeg",
    "/assets/user-4.jpeg",
]

const Hero = () => {
    return (
        <section className="flex flex-col items-center min-h-screen justify-center bg-[url('/assets/heroBanner.png')]
    bg-cover bg-center bg-no-repeat px-4 pt-20">
            
            <Animated y={-20} delay={0.2}>
                <p className='text-orange-600'>WHERE FLAVOR MEETS ELEGANCE</p>
            </Animated>
            <Animated>
                <h1 className='text-5xl md:text-6xl font-medium max-w-3xl text-center mt-5
                font-urbanist text-balance'>
                    Crafted for unforgettable dining moments
                </h1>
            </Animated>
            <Animated delay={0.2}>
                <p className='text-zinc-600 max-w-md text-center mt-3'>Experience carefully curated menus, fresh local ingredients and 
                    impeccable service in a space made for every celebration.</p>
            </Animated>
            <Animated >
                <a href='$booking-process' className='transition block mt-8 pl-7 pr-7 bg-orange-500 p-3  cursor-pointer 
                rounded-full text-white font-semibold hover:bg-orange-600'>
                        Book a table</a>
            </Animated>
            <Animated className="flex items-center justify-center md:justify-start mt-9">
                <div className='flex -space-x-3.5 pr-3'>
                    {avatars.map((src,index) => (
                        <img key={index}   src={src} alt='guest' className='size-10 border-2 border-slate-50 rounded-full 
                        hover:-translate-y-px transition' />
                    ))}
                </div>
                <div>
                    <div className='flex items-center gap-0.5'>
                        {[...Array(5)].map((_, i)=>(
                            <Star key={i} className="size-3.5 fill-orange-500 text-orange-500" />
                        ))}
                    </div>
                    <div className='text-zinc-800'>4.8/5 Rating - 10,000 reviews</div>
                </div>
            </Animated>
            

        </section>
    )
}

export default Hero

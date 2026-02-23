import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react';

function Intro() {
    const glowRef1 = useRef<HTMLDivElement>(null);
    const glowRef2 = useRef<HTMLDivElement>(null);

    const welcomeTextRef = useRef<HTMLDivElement>(null);
    const presentTextRef = useRef<HTMLDivElement>(null);
    const greetingTextBoxRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const tl = gsap.timeline();

        tl.fromTo(welcomeTextRef.current,
            { opacity: 0, y: 30, filter: 'blur(10px)' },
            { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.25, ease: "power2.out", delay: 0.5 }
        ).fromTo(presentTextRef.current,
            { opacity: 0, y: 30, filter: 'blur(10px)' },
            { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.25, ease: "power2.out", delay: 0.5 }
        ).fromTo(greetingTextBoxRef.current,
            { opacity: 1, filter: 'blur(0px)' },
            { opacity: 0, filter: 'blur(25px)', duration: 1.75, ease: "power2.out", delay: 0.5 }
        ).fromTo(glowRef2.current,
            { opacity: 0.3 },
            { opacity: 0, scale: 2, filter: 'blur(25px)', duration: 0.25, ease: "bounce.out" },
        ).fromTo(glowRef1.current,
            { opacity: 0.2 },
            {
                opacity: 1, xPercent: -50, top: "50%",
                left: "50%", yPercent: -50, scale: 0.1, duration: 1, ease: "power3.inOut"
            },
        )

    }, [])

    return (
        <div className='relative h-screen w-full bg-[#030303] overflow-hidden flex items-center justify-center font-sans'>

            <div
                ref={glowRef1}
                className='absolute top-[10%] left-[20%] w-120 h-120 bg-indigo-600 rounded-full blur-[120px] pointer-events-none'
            />
            <div
                ref={glowRef2}
                className='absolute bottom-[10%] right-[10%] w-160 h-160 bg-purple-700 rounded-full blur-[140px] pointer-events-none'
            />

            <div
                className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
                style={{
                    backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")'
                }}
            ></div>

            <div ref={greetingTextBoxRef} className='relative z-10 flex flex-col items-center justify-center text-center px-4 '>
                <h1 ref={welcomeTextRef} className='pb-4 text-4xl md:text-7xl font-medium text-transparent bg-clip-text bg-linear-to-b from-white to-gray-400 tracking-[0.3em] uppercase'>
                    KronosCoder
                </h1>
                <p ref={presentTextRef} className='text-2xl text-upper font-light text-transparent bg-clip-text bg-linear-to-b from-white to-gray-400 tracking-[0.3em] uppercase'>
                    present
                </p>
            </div>

        </div>
    )
}

export default Intro
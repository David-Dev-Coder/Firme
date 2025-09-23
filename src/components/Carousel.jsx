'use client';
import { useEffect, useRef, useState } from "react";
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import ImageWithSkeleton from "./ImageWithSkeleton";

export default function Carousel() {
    const [leftBlock, setLeftBlock] = useState(true);
    const [rightBlock, setRightBlock] = useState(true);
    const carousel = useRef(null);
    const scrollTimeout = useRef(null);

    const handleUpdate = () => {
        if (carousel.current.scrollLeft <= 0) setLeftBlock(true);
        else if (carousel.current.clientWidth >= carousel.current.scrollWidth) setRightBlock(true);
        else setLeftBlock(false);

        if (carousel.current.scrollLeft + carousel.current.clientWidth >= carousel.current.scrollWidth) setRightBlock(true);
        else setRightBlock(false);
    };

    const handleScroll = () => {
        if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
        scrollTimeout.current = setTimeout(() => {
            if (!carousel.current) return;
            handleUpdate();
        }, 150); 
    };

    const handlePrev = () => carousel.current.scrollBy({ left: -carousel.current.clientWidth, behavior: "smooth" });
    const handleNext = () => carousel.current.scrollBy({ left: carousel.current.clientWidth, behavior: "smooth" });

    useEffect(() => {
        handleUpdate();
    }, []);

    return (
        <div className="flex items-center w-full relative">
            <div className={`h-full absolute items-center left-0 z-20 bg-gradient-to-l from-transparent to-black ${leftBlock ? "hidden" : "flex"}`}>
                <button className="w-16 text-4xl h-full cursor-pointer grid place-items-center text-zinc-400 hover:text-white transition duration-200" onClick={handlePrev}><IoIosArrowBack /></button>
            </div>
            <div className="flex flex-col overflow-hidden overflow-x-auto px-4 sm:px-16 no-scrollbar scroll-smooth scroll" ref={carousel} onScroll={handleScroll}>
                <div className="w-max flex gap-3 py-3">
                    {
                        Array.from({ length: 11 }).map((_, i) => (
                            <div key={i} className="relative w-[200px] h-[300px] bg-zinc-800 rounded-xl hover:ring-2 ring-white overflow-hidden cursor-pointer transition duration-200">
                                <ImageWithSkeleton src={`https://dummyjson.com/image/200x300/27272a/ffffff?text=Imagem+${i + 1}`} alt="Image description" />
                            </div>
                        ))
                    }
                </div>
            </div>
            <div className={`h-full absolute flex items-center right-0 z-20 bg-gradient-to-r from-transparent to-black ${rightBlock ? "hidden" : "flex"}`}>
                <button className="w-16 text-4xl h-full cursor-pointer grid place-items-center text-zinc-400 hover:text-white transition duration-200" onClick={handleNext}><IoIosArrowForward /></button>
            </div>
        </div>
    );
}

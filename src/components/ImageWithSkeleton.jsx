import { useState, useEffect } from "react";

function ImageWithSkeleton({ src, alt }) {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const img = new window.Image();
        img.src = src;
        img.onload = () => setIsLoading(false);
    }, [src]);

    return (
        <div className="relative w-full h-full flex items-center justify-center">
            {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-opacity-70 z-10">
                    <svg className="animate-spin h-8 w-8 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
                    </svg>
                </div>
            )}

            <img src={src} alt={alt} className="w-full h-full object-cover" style={{ opacity: isLoading ? 0 : 1, transition: "opacity 0.3s ease" }} />
        </div>
    );
}

export default ImageWithSkeleton;

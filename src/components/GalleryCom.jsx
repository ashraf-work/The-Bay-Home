import { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export default function GalleryCom({ images = [] }) {
    const [index, setIndex] = useState(0);
    const [open, setOpen] = useState(false);

    if (!images.length) return null;

    const next = () => {
        setIndex((prev) => (prev + 1) % images.length);
    };

    const prev = () => {
        setIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    return (
        <>
            {/* ✅ GRID VIEW (THIS IS WHAT YOU WANT) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {images.map((img, i) => (
                    <img
                        key={i}
                        src={img}
                        onClick={() => {
                            setIndex(i);
                            setOpen(true);
                        }}
                        className="w-full h-48 sm:h-52 md:h-56 object-cover rounded-xl cursor-pointer"
                        alt=""
                    />
                ))}
            </div>

            {/* FULLSCREEN MODAL */}
            {open && (
                <div className="fixed inset-0 bg-black/80 z-50 flex flex-col">

                    {/* TOP */}
                    <div className="flex justify-between items-center px-4 py-4 text-white">
                        <span>{index + 1} / {images.length}</span>
                        <button onClick={() => setOpen(false)}>
                            <X size={26} />
                        </button>
                    </div>

                    {/* IMAGE */}
                    <div className="flex-1 flex items-center justify-center relative">

                        <button
                            onClick={prev}
                            className="absolute left-4 bg-white/10 p-2 rounded-full text-white"
                        >
                            <ChevronLeft />
                        </button>

                        <img
                            src={images[index]}
                            className="max-h-[80vh] max-w-full rounded-lg"
                            alt=""
                        />

                        <button
                            onClick={next}
                            className="absolute right-4 bg-white/10 p-2 rounded-full text-white"
                        >
                            <ChevronRight />
                        </button>
                    </div>

                    {/* THUMBNAILS */}
                    <div className="px-4 pb-4 overflow-x-auto">
                        <div className="flex gap-2 justify-center">
                            {images.map((img, i) => (
                                <img
                                    key={i}
                                    src={img}
                                    onClick={() => setIndex(i)}
                                    className={`h-14 w-20 object-cover rounded cursor-pointer ${i === index
                                            ? "border-2 border-white"
                                            : "opacity-60"
                                        }`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
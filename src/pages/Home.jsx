import Button from "../components/PrimaryBtn";


const topImages = [
    "/assets/1.jpg",
    "/assets/2.jpg",
    "/assets/3.jpg",
    "/assets/4.jpg",
    "/assets/5.jpg",
];

const bottomImages = [
    "/assets/6.jpg",
    "/assets/7.jpg",
    "/assets/8.jpg",
    "/assets/9.jpg",
    "/assets/10.png",
];

export default function Home() {

    return (
        <>

            <section className="py-12 overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-4 items-center">
                    <div>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl 
                           lg:ml-38 font-extrabold text-(--primary-color) leading-[1.1] 
                           lg:whitespace-nowrap">
                            No Planning. No Stress.
                        </h1>

                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl 
                           font-extrabold text-(--primary-color) leading-[1.1]">
                            Just Paradise.
                        </h1>
                    </div>
                    <div className="mt-2 md:mt-10 lg:mt-32">
                        <p className="text-gray-500 text-sm md:text-base max-w-md mb-5 leading-relaxed">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus,
                            luctus nec ullamcorper mattis.
                        </p>

                        <Button text="Learn More" />
                    </div>
                </div>

                <div className="w-full overflow-hidden my-8">
                    <div className="flex animate-marquee">
                        {[...topImages, ...topImages].map((img, index) => (
                            <img
                                key={index}
                                src={img}
                                alt=""
                                className="h-36 md:h-44 w-auto mx-2 object-cover"
                            />
                        ))}
                    </div>
                </div>
                <div className="w-full overflow-hidden my-8">
                    <div className="flex animate-marquee-reverse">
                        {[...bottomImages, ...bottomImages].map((img, index) => (
                            <img
                                key={index}
                                src={img}
                                alt=""
                                className="h-36 md:h-44 w-auto mx-2 object-cover"
                            />
                        ))}
                    </div>
                </div>
            </section>

            <section className="max-w-6xl mx-auto px-6 md:pt-6 pb-12">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="text-(--text-color)">
                        <h2 className="primary-heading mt-2">
                            Step Into Effortless Waterfront Living
                        </h2>

                        <p className="mt-4 text-md">
                            <strong>The Home:</strong> A brand-new, two-story modern retreat on the Bayside with 3 beds, 2 baths upstairs and a private 1/1 guest suite below.
                        </p>
                        <p className="mt-4 text-md">
                            <strong>The Dock:</strong> Your 60-ft private dock sits on a calm canal, with easy access to open water ready for your fishing adventures.
                        </p>
                        <p className="mt-4 text-md">
                            <strong>The Boat:</strong> Fully reserved, cleaned, and topped with fuel waiting at your dock for your next sunrise or sunset.
                        </p>
                        <p className="mt-4 text-md">
                            <strong>The Experience:</strong> From built-in Sonos audio to the resort-style pool and beach area, every element invites you to unwind.
                        </p>
                    </div>

                    <div className="flex justify-center lg:justify-end">
                        <img
                            src="/assets/h-1.jpg"
                            alt="home"
                            className=""
                        />
                    </div>

                </div>
            </section>

            <section className="max-w-6xl mx-auto px-6 md:pt-6 pb-12">
                <div className="grid lg:grid-cols-2 gap-12 items-center">

                    <div className="flex justify-center lg:justify-end">
                        <img
                            src="/assets/h-2.jpg"
                            alt="home"
                            className=""
                        />
                    </div>

                    <div className="text-(--text-color)">
                        <h2 className="primary-heading mt-2">
                            Luxury Service, Island Simplicity
                        </h2>

                        <p className="mt-4 text-md font-bold">
                            Want a private chef to prepare your fresh catch? Already arranged.
                        </p>
                        <p className="mt-4 text-md font-bold">
                            Need your fridge stocked before arrival? Consider it done.
                        </p>
                        <p className="mt-4 text-md">
                            Every stay includes personalized concierge service that curates your perfect Keys experience fishing charters, family outings, private beach dinners, and more.
                        </p>
                    </div>

                </div>
            </section>

            <section className="max-w-6xl mx-auto px-6 md:pt-6 pb-12">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="text-(--text-color)">
                        <h2 className="primary-heading mt-2">
                            For the True Fisherman (and His Family)
                        </h2>

                        <p className="mt-4 text-md">
                            Casa Coco is designed for the fisherman who loves adventure and the family that loves comfort.
                        </p>
                        <p className="mt-4 text-md">
                            Spend the morning chasing sailfish and the afternoon lounging by the pool or the private beach.
                        </p>
                        <p className="mt-4 text-md">
                            With seamless service and coastal luxury, everyone finds their version of paradise.
                        </p>
                    </div>

                    <div className="flex justify-center lg:justify-end">
                        <img
                            src="/assets/h-3.jpg"
                            alt="home"
                            className=""
                        />
                    </div>

                </div>
            </section>

        </>
    );
}


export default function Gallery() {
    return (
        <>
            <section className="max-w-6xl mx-auto py-12 px-4">
                <h1 className="primary-heading text-center mb-6">
                    Gallery
                </h1>
                <div className="grid gap-6">

                    {/* Row 1 */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                        <img
                            src="assets/g-1.jpg"
                            className="w-full h-48 sm:h-52 md:h-52 object-cover rounded-xl"
                            alt=""
                        />
                        <img
                            src="assets/g-2.jpg"
                            className="w-full h-48 sm:h-52 md:h-52 object-cover rounded-xl"
                            alt=""
                        />
                        <img
                            src="assets/g-3.jpg"
                            className="w-full h-48 sm:h-52 md:h-52 object-cover rounded-xl"
                            alt=""
                        />
                    </div>

                    {/* Row 2 */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                        <img
                            src="assets/g-4.jpg"
                            className="w-full h-48 sm:h-52 md:h-52 object-cover rounded-xl"
                            alt=""
                        />
                        <img
                            src="assets/g-5.jpg"
                            className="w-full h-48 sm:h-52 md:h-52 object-cover rounded-xl"
                            alt=""
                        />
                        <img
                            src="assets/g-6.jpg"
                            className="w-full h-48 sm:h-52 md:h-52 object-cover rounded-xl"
                            alt=""
                        />
                    </div>

                </div>
            </section>
        </>
    );
}
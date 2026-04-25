import Link from "next/link";

const LandingPage = () => {
    return (
        <>
            <HeroSection />
            <Service />
        </>
    );
};

const HeroSection = () => {
    return (
        <div className="relative w-screen h-screen overflow-hidden">
            <video
                autoPlay
                muted
                loop
                playsInline
                className="absolute top-0 left-0 w-full h-full object-cover"
            >
                <source src="/videoplayback2.mp4" type="video/mp4" />
            </video>
        </div>
    );
};
const Service = () => {
    return (
        <div className="relative w-screen h-screen overflow-hidden">
            <div className="flex items-center justify-center h-screen w-full">
                <Link href={"/agent"}>
                    <button className="bg-blue-600 p-2 rounded-xl hover:scale-120 transition-all">
                        OPEN AGENT
                    </button>
                </Link>
            </div>
        </div>
    );
};

export default LandingPage;

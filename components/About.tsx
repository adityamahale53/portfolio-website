"use client";

export default function About() {
    return (
        <section id="about" className="py-12 md:py-24 px-6 md:px-12 bg-background min-h-0 md:min-h-[80vh] flex flex-col items-center justify-center relative overflow-hidden transition-colors duration-300">
            <div className="max-w-[1200px] mx-auto text-center flex flex-col items-center justify-center space-y-8 md:space-y-16 lg:space-y-32">
                <h3 className="font-anton uppercase text-3xl md:text-5xl tracking-wide text-primary hover:text-secondary transition-colors duration-300 cursor-default">ABOUT</h3>

                <h2 className="font-anton uppercase text-4xl md:text-7xl lg:text-[100px] leading-[1.05] text-primary hover:text-secondary transition-colors duration-300 px-4 text-center max-w-5xl cursor-default">
                    ADITYA MAHALE IS A SOFTWARE DEVELOPER AND AI ENTHUSIAST BASED IN PUNE, INDIA.
                </h2>

                <p className="font-anton uppercase text-3xl md:text-6xl lg:text-[80px] leading-[1.05] text-secondary hover:text-primary transition-colors duration-300 max-w-4xl px-4 text-center cursor-default">
                    HE BUILDS INTELLIGENT SYSTEMS USING MACHINE LEARNING, COMPUTER VISION AND MODERN WEB TECHNOLOGIES.
                </p>

                <p className="font-anton uppercase text-2xl md:text-5xl lg:text-[60px] leading-[1.05] text-tertiary hover:text-primary transition-colors duration-300 max-w-4xl px-4 text-center cursor-default">
                    HIS WORK FOCUSES ON SOLVING REAL-WORLD PROBLEMS USING DATA, AI AND FULL STACK DEVELOPMENT.
                </p>
            </div>
        </section>
    );
}

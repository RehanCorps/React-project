'use client'
import { CheckIcon, ChevronRightIcon, VideoIcon } from "lucide-react";
import TiltedImage from "@/components/TiltImage";
import { motion } from "framer-motion";
import Link from "next/link"; 

export default function HeroSection() {
    const specialFeatures = [
        "Free strategy consultation",
        "No obligations, no hard selling",
        "Custom solutions, not templates",
    ];

    return (
        <div className="relative flex flex-col items-center justify-center px-4 md:px-16 lg:px-24 xl:px-32">
            <div className="absolute top-30 -z-10 left-1/4 size-72 bg-blue-600/100 blur-[60px]"></div>
             <motion.div className="absolute top-30 -z-5 transform-3d w-full max-w-4xl"
             initial={{ y: -20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, type: "spring", stiffness: 320, damping: 70, mass: 1 }}  >
                <motion.img src="/assets/71be7bc3-15ba-490f-872d-0b562ea9056b_removalai_preview.png"
                    className="w- rounded-[80px] "
                    alt="hero section showcase"
                />
            </motion.div>
            <motion.a href="#contact" className="group flex items-center gap-2 rounded-full p-1 pr-3 mt-44 text-blue-100 bg-blue-900/100"
                initial={{ y: -20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
            >
               
<span className="bg-cyan-900 text-white text-xs px-3.5 py-1 rounded-full">
                    NEW
                </span>
                <p className="flex items-center gap-1">
                    <span>Book yourself a <span style={{color: "#ffffff", textShadow: "0 0px 20px rgb(255, 255, 255)"}}>FREE</span> consultancy</span>
                    <ChevronRightIcon size={16} className="group-hover:translate-x-0.5 transition duration-300" />
                </p>
                
            </motion.a>
            <motion.h1 className="text-5xl/17 md:text-6xl/21 font-medium max-w-2xl text-center"
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 240, damping: 70, mass: 1 }}
            >
                Digital Solutions that give {" "}
                <span className="bg-gradient-to-r from-[#1a01ff] dark:from-[#1a01ff] to-[#d8d4ff] dark:to-[#E1C9FF] bg-clip-text text-transparent px-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-nowrap">Real Advantage</span>
            </motion.h1>
            <motion.p className="text-base text-center text-slate-200 max-w-lg mt-6"
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
            >
                No complexity. No noise. Just clean, reliable automation & solutions to boost efficiency.</motion.p>
            <motion.div className="flex items-center gap-4 mt-8"
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 320, damping: 70, mass: 1 }}
            >
                <Link href="#">
                    <button  className="bg-blue-600/70 hover:bg-blue-700/70 text-white text-shadow rounded-full px-7 h-11">
                        Get started
                    </button>
                </Link>
                <button className="flex items-center gap-2 border border-blue-900 hover:bg-blue-950/50 transition rounded-full px-6 h-11">
                    <VideoIcon strokeWidth={1} />
                    <span>Watch demo</span>
                </button>
            </motion.div>

            <div className="flex flex-wrap justify-center items-center gap-4 md:gap-14 mt-12">
                {specialFeatures.map((feature, index) => (
                    <motion.p className="flex items-center gap-2" key={index}
                        initial={{ y: 30, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2, duration: 0.3 }}
                    >
                        <CheckIcon className="size-5 text-white-600" />
                        <span className="text-slate-400 ">{feature}</span>
                    </motion.p>
                ))}
            </div>
            <TiltedImage />
        </div>
    );
}
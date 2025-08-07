import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';
import { motion } from 'motion/react';

const Plans = () => {
    useEffect(()=> {
        AOS.init();
      },[])

  return (
    <section data-aos='fade-up' data-aos-once='true' id="pricing" className="scroll-mt-20 flex flex-col justify-center items-center">
        <h2 className="font-semibold text-4xl mt-10 mb-10 dark:text-white">CHOOSE PLAN:</h2>
        <div className="flex flex-col md:flex-row gap-6">
            <motion.button whileHover={{scale: 1.05}} whileTap={{scale: 0.95}} className="drop-shadow-2xl h-60 w-[80vw] md:w-[40vw] bg-white rounded-2xl flex flex-col justify-around items-start px-10">
                <h3 className="text-3xl font-bold">Plus</h3>
                <div className="flex flex-row items-center justify-between w-full">
                    <h4 className="text-2xl">$2.99/month</h4>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                    </svg>
                </div>
            </motion.button>
            <motion.button whileHover={{scale: 1.05}} whileTap={{scale: 0.95}} className="drop-shadow-2xl h-60 w-[80vw] md:w-[40vw] bg-teal-700 text-white rounded-2xl flex flex-col justify-around items-start px-10">
                <h3 className="text-3xl font-bold">Premium</h3>
                <div className="flex flex-row items-center justify-between w-full">
                    <h4 className="text-2xl">$6.99/month</h4>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                    </svg>
                </div>
            </motion.button>
        </div>
    </section>
  )
}

export default Plans
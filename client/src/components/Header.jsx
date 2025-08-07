import { useState } from "react"
import Menu from "./Menu.jsx";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';
import { motion } from "motion/react"

const Header = () => {
  const [isOpen,setIsOpen] = useState(false);

  useEffect(()=> {
      AOS.init();
    },[])

  return (
    <>
      <nav data-aos='fade-down' data-aos-once='true' className="fixed top-0 w-full z-50 max-w-screen h-20 items-center bg-[#e2ecf8]/90 dark:bg-gray-900/50 flex flex-row justify-between">
        <div className="px-6 font-extrabold dark:text-white">Logo</div>
        <div className="md:hidden">
          <button className="px-6 block md:hidden" onClick={()=>setIsOpen(!isOpen)}>
            {
            isOpen ? <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" className="dark:text-white" />
            </svg> : <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" className="dark:text-white"/>
            </svg>
            }
          </button>
          <Menu isOpen={isOpen} setIsOpen={setIsOpen}/>
        </div>
        <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <Menu isOpen={true} setIsOpen={setIsOpen}/>
        </div>
        <div className="px-4 hidden md:flex">
          <a href="login"><motion.button whileHover={{scale: 1.05}} whileTap={{scale: 0.95}} className="px-6 py-2 rounded-xl bg-teal-600 text-white">Login</motion.button></a>
          <a href="signup"><motion.button whileHover={{scale: 1.05}} whileTap={{scale: 0.95}} className="px-4 py-2 hidden lg:block border-1 rounded-xl mx-4 dark:text-white">Sign Up</motion.button></a>
        </div>
      </nav>
    </>
  )
}

export default Header
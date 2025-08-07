import {motion} from 'motion/react';

const Menu = ({isOpen, setIsOpen}) => {
  const handleClick = (e, id) => {
    e.preventDefault();
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({behavior: "smooth"});
    }
    setIsOpen(false);
  }

  return (
    <>
        <div className={`absolute md:justify-around md:relative md:flex-row md:w-full md:mb-2 text-xl flex flex-col dark:text-white bg-white/90 dark:bg-gray-800/70 py-4 rounded-xl mt-2 right-6 ${isOpen ? 'opacity-100 max-h-96 pointer-events-auto' : 'opacity-0 max-h-0 pointer-events-none'} transition-all`}>
          <motion.a whileHover={{scale: 1.10}} whileTap={{scale: 0.95}} href="#products" onClick={e => handleClick(e, "products")} className="md:py-0 px-6 py-4 md:w-full w-50 text-xl">Products</motion.a>
          <motion.a whileHover={{scale: 1.10}} whileTap={{scale: 0.95}} href="#features" onClick={e => handleClick(e, "features")} className="md:py-0 px-6 py-4 md:w-full w-50 text-xl">Features</motion.a>
          <motion.a whileHover={{scale: 1.10}} whileTap={{scale: 0.95}} href="#pricing" onClick={e => handleClick(e, "pricing")} className="md:py-0 px-6 py-4 md:w-full w-50 text-xl">Pricing</motion.a>
          <motion.a whileHover={{scale: 1.10}} whileTap={{scale: 0.95}} href="#contact" onClick={e => handleClick(e, "contact")} className="md:py-0 px-6 py-4 md:w-full w-50 text-xl">Contact</motion.a>
        </div>
    </>
  )
}

export default Menu
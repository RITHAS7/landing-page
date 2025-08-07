import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';


const Hero = () => {
  const handleClick = (e) => {
    e.preventDefault();
    const pricing = document.getElementById('pricing');
    pricing.scrollIntoView({behavior:"smooth"})
  }

  useEffect(()=> {
    AOS.init();
  },[])

  return (
    <>
      <section id="products" className="scroll-mt-20 min-h-screen md:min-h-fit md:mb-20 bg-[#e2ecf8] dark:bg-gray-900 dark:text-white flex flex-col md:flex-row md:pt-40 justify-center items-start pt-20 text-left px-4">
        <div className="flex-1 pl-8 lg:pt-10" data-aos-once='true' data-aos='fade-right'>
          <div className="py-2">
            <h1 className="text-5xl leading-17 py-4">
              <b>Get paid early</b> <br />save automatically <br />all your pay.
            </h1>
            <p>Supports small businesses with simple invoicing, powerful integrations and cash flow management tools.</p>
          </div>
          <form className="py-4 self-start">
            <input className='bg-white dark:text-black px-4 w-80 py-2 rounded-xl text-sm' placeholder="Your businees email" />
            <button type="submit" onClick={e => handleClick(e)} className="bg-teal-800 text-white px-6 py-1.5 rounded-xl absolute left-70">Get Started</button>
          </form>
        </div>
        <div data-aos='fade-left' data-aos-once='true' className="h-65 md:h-full overflow-hidden flex-1 w-auto object-contain">
          <img src="./hero-removebg-preview.png" height={552} width={736} className=""></img>
        </div>
      </section>
    </>
  )
}

export default Hero
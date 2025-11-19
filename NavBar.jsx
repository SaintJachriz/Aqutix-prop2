import {useState, useEffect} from 'react'
import logo from '../assets/logo.png'
import { Menu, X } from 'lucide-react';
// import { cn } from '@/lib/utils';
export const NavBar = () => {
  const [nav, setNav] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.screenY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = () => {
    setNav(!nav)
  }

  const links = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Orders', href: '#orders' },
    { name: 'Contact', href: '#contact' },
    { name: 'Docs', href: '#docs' },
  ];

  return (
    <nav className={`fixed w-full z-40 transition-all duration-300
        ${isScrolled ? 'py-3 bg-background/80 backdrop-blur-xl shadow-xs' : 'py-5 bg-transparent'}`
      }>
    <div className='flex justify-around'>
      <div className='hidden md:flex'>
        <img src={logo} alt="" className='w-[70px]' />
      </div>
      <nav className="hidden gap-9 text-lg mt-3 font-stack md:flex">
        {links.map((link, key) => (
          <a
            key={key}
            href={link.href}
            className="relative cursor-pointer group mt-2 text-white"
          >
            {link.name}
            <span className="absolute left-0 -bottom-1 h-[3px] top-7 w-0 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
          </a>
        ))}
      </nav>
        <button className='text-white font-stack mt-[11px] bg-blue-500 w-[200px] h-[42px] rounded-3xl cursor-pointer duration-500 hover:bg-transparent hover:border border-blue-700'>Trade Now</button>
        
        <div className='flex justify-between bg-black z-99 backdrop-blur-[10px] w-full fixed md:hidden'>
          <img src={logo} alt="logo" className='w-[70px] md:hidden float' />
      <div onClick={handleNav} className='duration-500 text-white mt-5 mr-3'>
        {nav ? (
          <X size={24} />
        ) : (
            <Menu size={24} />
        )}
      </div>
        </div>
        
      </div>
      <div className={`absolute md:hidden w-[60%] bg-[#03050A] h-screen duration-500 ease-in-out ${nav ? 'translate-0' : 'translate-[-1000px]'}`}>
        <ul className='text-white font-stack gap-9 flex flex-col font-4xl'>
          {/* <img src={logo} alt="logo" className='w-[70px] ml-[-11px]'/> */}
        {links.map((link, key) => (
          <a key={key}
            className='pt-7'
            href={link.href}
          >
            {
              link.name
            }
          </a>
        ))}
          <a className='w-[101%] bg-blue-600 text-center h-[50px] pt-3'>
            Trade Now
          </a>
       </ul>

      </div>
    </nav>
  )
}
import { Link } from "react-router-dom";
import { links, menuLinks } from "../data/headerData";
import { Facebook, Twitter, Instagram, AlignJustify, X } from "lucide-react";
import { useEffect, useState } from "react";
import { motion } from "motion/react";

const Header = () => {
  // mobele Menu
  const [openMenu, setOpeMenu] = useState(false);
  // icon 
  const iconMap = {
    facebook: <Facebook size={24} />,
    twitter: <Twitter size={24} />,
    instagram: <Instagram />,
  };

  // body Scroll OFF when Mobile menu open 
  useEffect(()=>{
    if (openMenu) {
      document.body.style.overflow="hidden"
    }
    else{
      document.body.style.overflow="auto"
    };
    return()=>{
      document.body.style.overflow="auto"
  }
  },[openMenu])

  return (
    <section className="py-10 shadow px-2">
      <div className="container mx-auto">
        <header className="flex items-center justify-between">
          {/* Logo */}
          <Link to={"/"} className="text-2xl font-normal text-black">
            Foodland<span className="text-orange-500">.</span>
          </Link>
          {/* Desktop Menus  */}
          <nav className="hidden md:block">
            <ul className="flex md:space-x-[40px] lg:space-x-[60px]">
              {menuLinks.map((item) => (
                <li key={item.id} className="">
                  <Link to={item.path}>{item.name}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="hidden md:flex md:space-x-[25px] lg:space-x-[40px]">
            {links.map((links) => (
              <a
                target="_blank"
                rel="noopener noreferrer"
                href={links.url}
                className=""
                key={links.id}
              >
                {iconMap[links.name]}
              </a>
            ))}
          </div>
          {/* mobile Toggle icon  */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="md:hidden"
            onClick={() => setOpeMenu(!openMenu)}
          >
            {openMenu ?  <X /> : <AlignJustify /> }
          </motion.button>
          {/* Mobile Menu */}
          {openMenu && (
            <div className="md:hidden absolute top-28 left-0 w-full bg-black shadow p-3 text-white">
              <ul className="space-y-4">
                {menuLinks.map((item) => (
                  <li key={item.id}>
                    <Link to={item.path} onClick={()=>setOpeMenu(false)}  className="block">{item.name}</Link>
                  </li>
                ))}
              </ul>
              <div className="flex gap-2 mt-6">
                {links.map((item)=>(
                  <a href={item.url} rel="noopener noreferrer">{iconMap[item.name]}</a>
                ))}
              </div>
            </div>

          )}
        </header>
      </div>
    </section>
  );
};

export default Header;

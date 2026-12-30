
import { motion } from 'framer-motion'
import { FiGithub, FiInstagram, FiFacebook, FiMenu, FiX } from 'react-icons/fi'
import { useState } from "react"
import { siteConfig } from "../config/siteConfig"

const Header = ({ openContactForm }) => {
  // toggle the menu open/close
  const [isOpen, setIsOpen] = useState(false)
  const toggleMenu = () => setIsOpen((prev) => !prev)

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ]

  const socialItems = [
    { name: 'Facebook', href: siteConfig.socialLinks.facebook, Icon: FiFacebook },
    { name: 'GitHub', href: siteConfig.socialLinks.github, Icon: FiGithub },
    { name: 'Instagram', href: siteConfig.socialLinks.instagram, Icon: FiInstagram },
  ]

  return (
    <header className="absolute top-0 left-0 w-full transition-all duration-300 z-50">
      <div>
        <div className="container mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16 md:h-20">
          {/* Logo or Brand Name */}
          <motion.a
            href="#home"
            className="flex items-center"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 25,
              delay: 0.4,
              duration: 1.8,
            }}
          >
            <div className="h-10 w-10 rounded-xl bg-gradient-to-r from-pink-500 to-rose-300 flex items-center justify-center text-white font-bold text-xl mr-3 shadow-md shadow-pink-500/30">
              {siteConfig.initial}
            </div>
            <span className="font-bold text-xl bg-gradient-to-r from-pink-300 to-rose-100 bg-clip-text text-transparent">
              {siteConfig.name}
            </span>
          </motion.a>

          {/* Desktop Navigation bar */}
          <nav className="lg:flex hidden space-x-8">
            {navLinks.map((item, index) => (
              <motion.a
                key={item.name}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 20,
                  delay: 0.7 + index * 0.2,
                }}
                className="relative text-white hover:text-pink-400 font-bold transition-colors duration-300 group"
                href={item.href}
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-pink-500 group-hover:w-full transition-all duration-300" />
              </motion.a>
            ))}
          </nav>

          {/* Right side: Social Icons and Hire Me button */}
          <div className="hidden lg:flex items-center">
            <div className="flex items-center space-x-4">
              {socialItems.map((item) => {
                const SocialIcon = item.Icon;
                return (
                  <motion.a
                    key={item.name}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.3, duration: 0.8 }}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${siteConfig.name} on ${item.name}`}
                    className="text-pink-100/80 hover:text-pink-400 transition-colors duration-300"
                  >
                    <SocialIcon className="w-5 h-5" />
                  </motion.a>
                );
              })}
            </div>

            <motion.button
              onClick={openContactForm}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay: 1.6,
                duration: 0.8,
                type: "spring",
                stiffness: 100,
                damping: 15,
              }}
              className="ml-4 px-4 py-2 rounded-xl bg-gradient-to-r from-pink-400 to-rose-200 text-black font-bold hover:from-pink-600 hover:to-rose-500 hover:text-white transition-all duration-500 shadow-md shadow-pink-500/20"
            >
              Hire Me
            </motion.button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <motion.button
              whileTap={{ scale: 0.7 }}
              className="text-pink-200"
              onClick={toggleMenu}
              aria-label="Toggle menu"
            >
              {isOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          transition={{ duration: 0.4 }}
          className="lg:hidden overflow-hidden bg-[#1e0617]/95 backdrop-blur-md border-b border-pink-500/20 rounded-b-lg shadow-lg px-4 py-5 space-y-5"
        >
          <nav className="flex flex-col space-y-3">
            {navLinks.map((item) => (
              <a
                onClick={toggleMenu}
                className="text-white hover:text-pink-300 font-medium py-2 transition-colors"
                key={item.name}
                href={item.href}
              >
                {item.name}
              </a>
            ))}
          </nav>
          <div className="pt-4 border-t border-pink-500/20">
            <div className="flex space-x-5">
              {socialItems.map((item) => {
                const SocialIcon = item.Icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${siteConfig.name} on ${item.name}`}
                    className="text-pink-200 hover:text-pink-400 transition-colors"
                  >
                    <SocialIcon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>

            <button
              onClick={() => {
                setIsOpen(false);
                openContactForm();
              }}
              className="w-full px-4 py-2 bg-gradient-to-r from-pink-600 to-rose-400 hover:from-pink-700 hover:to-rose-500 text-white transition-all duration-300 rounded-lg shadow-lg hover:shadow-pink-500/40 mt-4 font-bold"
            >
              Hire Me
            </button>
          </div>
        </motion.div>
      )}
    </header>
  )
}

export default Header
import { useEffect, useState } from "react"
import {gsap} from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

import Header from "./components/header"
import HeroSection from "./components/HeroSection"
import CustomCursor from "./components/CustomCursor"
import AboutSection from "./components/AboutSection"
import ProjectsSection from "./components/ProjectsSection"
import ContactSection from "./components/ContactSection"
import Footer from "./components/Footer"
import ProgressBar from "./components/ProgressBar"
import Skills from "./components/Skills"




export default function App() {
  const [isContactFormOpen, setIsContactFormOpen] = useState(false);
  const openContactForm = () => {
    console.log("openContactForm called");
    setIsContactFormOpen(true);
  };
  const closeContactForm = () => setIsContactFormOpen(false);

  useEffect(() => {
    //register scroll trigger plugin
    gsap.registerPlugin(ScrollTrigger)

    const handleRefresh = () => ScrollTrigger.refresh()
    //refresh scrolltrigger when the page is loaded
    handleRefresh()
    window.addEventListener("load", handleRefresh)

    //clean up scroll trigger on component unmount
    return () => {
      window.removeEventListener("load", handleRefresh)
    }
  }, [])
  return (
   <>
   <Header openContactForm={openContactForm} />
   <HeroSection />
   <CustomCursor />
    <AboutSection />
    <ProjectsSection/>
    <Skills/>
    <ContactSection isContactFormOpen={isContactFormOpen} closeContactForm={closeContactForm} openContactForm={openContactForm}/>
    <Footer/>
    <ProgressBar/>
    
   
   </>
  )
}
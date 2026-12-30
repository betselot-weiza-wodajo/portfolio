import {useRef, useEffect, useState} from "react"
import {gsap} from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import {motion, AnimatePresence} from 'framer-motion'
import { FiX } from 'react-icons/fi'
import emailjs from 'emailjs-com';
import { siteConfig } from "../config/siteConfig";

const ContactSection = ({ isContactFormOpen, closeContactForm, openContactForm }) => {
    const formRef = useRef();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccessMessage, setShowSuccessMessage] = useState(false);

    const sendEmail = (e) => {
        e.preventDefault();
        if (isSubmitting) return;

        const { serviceId, templateId, publicKey } = siteConfig.emailjs;
        if (
            !serviceId ||
            serviceId.startsWith("YOUR_") ||
            !templateId ||
            templateId.startsWith("YOUR_") ||
            !publicKey ||
            publicKey.startsWith("YOUR_")
        ) {
            alert(
                `Please configure ${siteConfig.name}'s EmailJS credentials in src/config/siteConfig.js so messages go to her email.`
            );
            return;
        }

        setIsSubmitting(true);

        emailjs.sendForm(serviceId, templateId, formRef.current, publicKey)
            .then((result) => {
                console.log(result.text);
                setShowSuccessMessage(true);
                e.target.reset();
                setTimeout(() => {
                    setShowSuccessMessage(false);
                    closeContactForm();
                }, 3000);
            }, (error) => {
                console.error('FAILED...', error);
                alert('Failed to send message, please try again.');
            })
            .finally(() => {
                setIsSubmitting(false);
            });
    };

    // refs for circle element
    const circleRef = useRef(null)
    const sectionRef = useRef(null)
    const initialTextRef = useRef(null)
    const finalTextRef = useRef(null)

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger)

        const ctx = gsap.context(() => {
            gsap.set(circleRef.current, {scale: 1, backgroundColor:"white"})
            gsap.set(initialTextRef.current, {opacity: 1})
            gsap.set(finalTextRef.current, {opacity: 0})

            const tl = gsap.timeline({
                scrollTrigger:{
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "+=200%",
                    pin: true,
                    scrub:0.5,
                    anticipatePin: 1,
                    invalidateOnRefresh:true,
                },
            })

            tl.to(circleRef.current, {
                scale: 5,
                backgroundColor:"#EC4899",
                duration: 0.5,
                ease: "power1.inOut",
            }, 0)

            tl.to(initialTextRef.current, {
                opacity: 0,
                duration: 0.2,
                ease: "power1.out",
            }, 0)

            tl.to(circleRef.current, {
                scale: 17,
                backgroundColor:"#FBCFE8",
                duration: 0.5,
                ease: "power2.inOut",
                boxShadow:"0 0 50px 20px rgba(244, 114, 182, 0.35)",
            }, 0.5)

            tl.to(finalTextRef.current, {
                opacity: 1,
                duration: 0.2,
                ease: "power2.in",
            }, 0.7)
        }, sectionRef)

        ScrollTrigger.refresh()

        return () => {
            ctx.revert()
        }
    }, [])

    return (
      <>
        <section
          id="contact"
          ref={sectionRef}
          className="flex items-center justify-center bg-black relative"
        >
          {/* simple circle with minimal nesting */}
          <div
            ref={circleRef}
            className="w-24 sm:w-28 md:w-32 h-24 sm:h-28 md:h-32 
              rounded-full flex items-center justify-center relative transition-shadow 
              duration-1000 shadow-pink-300/50 shadow-lg bg-gradient-to-r from-pink-400 
              via-rose-300 to-pink-100"
          >
            {/* initial text */}
            <p
              ref={initialTextRef}
              className="text-black font-bold text-base sm:text-lg 
                md:text-xl absolute inset-0 flex items-center justify-center text-center"
            >
              SCROLL DOWN
            </p>

            {/* final text */}
            <div
              ref={finalTextRef}
              className="text-center relative flex flex-col items-center justify-center
                opacity-0"
            >
              <h1 className="text-black md:w-[14rem] w-[20rem] lg:scale-[0.18]
                sm:scale-[0.14] scale-[0.08] font-bold text-sm 
                sm:text-base leading-tight mb-5"
              >
                Let Us Build Your Brand Together
              </h1>

              <p className="text-black lg:w-[40rem] w-[20rem] absolute sm:mt-3 mt-1 md:scale-[0.1]
                scale-[0.068]">
                <br/>
                <br/>
                I bring ideas to life through design and code,
                crafting digital experiences that connect, inspire, and engage. 
                Every project is a blend of creativity and precision,
                built to look beautiful and perform flawlessly.
                From smooth interactions to bold visuals, 
                I love transforming concepts into memorable web moments.
              </p>

              <button onClick={openContactForm} className="px-10 py-2 rounded-xl bg-pink-600 text-white hover:bg-white
                hover:text-pink-600 transition-all duration-500 scale-[0.1] absolute sm:mt-9
                mt-7 text-nowrap font-semibold">
                Contact Me
              </button>
            </div>
          </div>
        </section>

        <AnimatePresence>
          {isContactFormOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{opacity:0}}
              transition={{ duration: 0.5}}
              className='fixed inset-0 bg-black/60 backdrop-blur-sm z-50
                flex items-center justify-center p-4'
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0, y:30}}
                animate={{ scale: 1, opacity: 1, y:0 }}
                exit={{scale:0.8, opacity:0, y:30}}
                transition={{
                  type:"spring",
                  stiffness:200,
                  damping:30,
                  duration:0.8
                }}
                className='bg-[#240619] border border-pink-400/25 rounded-xl shadow-xl shadow-pink-950/50 w-full
                  max-w-md p-6'
              >
                <>
                  <div className='flex justify-between items-center mb-4'>
                    <h1 className='text-2xl font-bold text-white'>Get In Touch with {siteConfig.name}</h1>

                    <button onClick={closeContactForm} aria-label="Close contact form">
                      <FiX className="w-5 h-5 text-pink-200 font-extrabold" />
                    </button>
                  </div>

                  {/* Input Form */}
                  <form ref={formRef} onSubmit={sendEmail} className='space-y-4'>
                    <div>
                      <label htmlFor='name' className='block text-sm font-medium text-pink-100 mb-1'>
                        Name
                      </label>
                      <input type='text' name="name" id='name' required placeholder='Your name'
                        className='w-full px-4 py-2 border border-pink-400/30 rounded-lg text-white placeholder-pink-200/50
                          focus:ring-2 focus:ring-pink-500 focus:border-pink-500 bg-[#380b28] outline-none'
                      />
                    </div>

                    <div>
                      <label htmlFor='email' className='block text-sm font-medium text-pink-100 mb-1'>
                        Email
                      </label>
                      <input type='email' name="email" id='email' required placeholder='Your email'
                        className='w-full px-4 py-2 border border-pink-400/30 rounded-lg text-white placeholder-pink-200/50
                          focus:ring-2 focus:ring-pink-500 focus:border-pink-500 bg-[#380b28] outline-none'
                      />
                    </div>

                    <div>
                      <label htmlFor='message' className='block text-sm font-medium text-pink-100 mb-1'>
                        Message
                      </label>
                      <textarea name="message" rows="4" id='message' required placeholder={`How can ${siteConfig.name} help you?`}
                        className='w-full px-4 py-2 border border-pink-400/30 rounded-lg text-white placeholder-pink-200/50
                          focus:ring-2 focus:ring-pink-500 focus:border-pink-500 bg-[#380b28] outline-none'
                      />
                    </div>

                    <motion.button
                      type='submit'
                      whileHover={{scale:1.03}}
                      whileTap={{scale:0.97}}
                      disabled={isSubmitting}
                      className='w-full px-4 py-2 bg-gradient-to-r from-pink-600 to-rose-400 text-white font-semibold
                        hover:from-pink-700 hover:to-rose-500 transition-all duration-300 rounded-lg shadow-lg hover:shadow-pink-500/40 disabled:opacity-60'
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </motion.button>
                  </form>
                </>
              </motion.div>

              {showSuccessMessage && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  className="fixed inset-0 z-50 flex items-center justify-center p-4"
                >
                  <div className="bg-[#240619] border border-pink-400/30 rounded-xl shadow-xl p-4 sm:p-6 w-full max-w-md flex items-center justify-center">
                    <div className="flex flex-col items-center">
                      <img src="/images/ok-img.png" alt="Message Sent" className="w-16 h-16 sm:w-24 sm:h-24 mb-2 sm:mb-4" />
                      <h2 className="text-xl sm:text-2xl font-bold text-white mb-1 sm:mb-2 text-center">
                        Message sent successfully!
                      </h2>
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </>
    )
}

export default ContactSection

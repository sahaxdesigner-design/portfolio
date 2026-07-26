import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Send } from 'lucide-react';
import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';

export function Contact() {
  const [isHovered, setIsHovered] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  
  // Magnetic button effect
  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    buttonRef.current.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
  };

  const handleMouseLeave = () => {
    if (!buttonRef.current) return;
    buttonRef.current.style.transform = `translate(0px, 0px)`;
    setIsHovered(false);
  };

  const handleRipple = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const circle = document.createElement("span");
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;

    const rect = button.getBoundingClientRect();
    
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${e.clientX - rect.left - radius}px`;
    circle.style.top = `${e.clientY - rect.top - radius}px`;
    circle.classList.add("ripple");

    const ripple = button.getElementsByClassName("ripple")[0];
    if (ripple) {
      ripple.remove();
    }

    button.appendChild(circle);
  };



  const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;
    try {
      await emailjs.sendForm('service_qltawtw','template_zxj40lg',formRef.current,'VG1QdNKXyJ-GqcUPa');
      alert('Message sent successfully!');
      formRef.current.reset();
    } catch(err){console.error(err);alert('Failed to send message.');}
  };

  return (
    <section id="contact" className="py-32 relative z-10 overflow-hidden">
      {/* Dynamic Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-background -z-10" />
      <motion.div 
        animate={{ 
          backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
        }}
        transition={{ duration: 20, ease: "linear", repeat: Infinity }}
        className="absolute inset-0 opacity-30 -z-10 pointer-events-none mix-blend-screen"
        style={{
          backgroundImage: "radial-gradient(circle at center, rgba(255,204,0,0.1) 0%, transparent 50%)",
          backgroundSize: "200% 200%"
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-display text-5xl md:text-7xl font-bold leading-[1.1] mb-6">
              Let's Build The <br />
              <span className="text-primary">Future</span> Together.
            </h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-md">
              Whether you have a visionary idea, need help with AI integration, or just want to chat about the future of tech—I'm ready.
            </p>

            <div className="flex gap-6">
              <a href="#" className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-foreground hover:bg-white/5 hover:border-primary transition-all duration-300 hover-trigger">
                <Github className="w-6 h-6" />
              </a>
              <a href="#" className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-foreground hover:bg-white/5 hover:border-primary transition-all duration-300 hover-trigger">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="mailto:hello@example.com" className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-foreground hover:bg-white/5 hover:border-primary transition-all duration-300 hover-trigger">
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form ref={formRef} className="glass-card p-8 md:p-10 rounded-3xl flex flex-col gap-6" onSubmit={sendEmail}>
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-medium text-muted-foreground ml-2">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="from_name" 
                  placeholder="John Doe"
                  className="bg-black/20 border border-white/10 rounded-xl px-6 py-4 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300 text-foreground"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-medium text-muted-foreground ml-2">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="from_email" 
                  placeholder="john@example.com"
                  className="bg-black/20 border border-white/10 rounded-xl px-6 py-4 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300 text-foreground"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium text-muted-foreground ml-2">Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows={4}
                  placeholder="Tell me about your project..."
                  className="bg-black/20 border border-white/10 rounded-xl px-6 py-4 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300 text-foreground resize-none"
                />
              </div>

              <div className="mt-4 relative h-[60px]">
                <button 
                  type="submit" 
                  ref={buttonRef}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  onMouseEnter={() => setIsHovered(true)}
                  onClick={handleRipple}
                  className="absolute inset-0 w-full h-full bg-primary text-primary-foreground font-semibold rounded-xl flex items-center justify-center gap-3 overflow-hidden transition-colors hover:bg-primary/90 hover-trigger group"
                  style={{ transition: 'transform 0.1s ease-out, background-color 0.3s ease' }}
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Send Message
                    <Send className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </span>
                  
                  {/* CSS for Ripple - appending it inline for this specific component */}
                  <style>{`
                    .ripple {
                      position: absolute;
                      border-radius: 50%;
                      transform: scale(0);
                      animation: ripple 0.6s linear;
                      background-color: rgba(255, 255, 255, 0.3);
                      z-index: 0;
                    }
                    @keyframes ripple {
                      to {
                        transform: scale(4);
                        opacity: 0;
                      }
                    }
                  `}</style>
                </button>
              </div>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

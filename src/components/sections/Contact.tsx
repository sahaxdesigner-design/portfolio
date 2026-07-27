import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Send, Check, Loader2, AlertCircle } from 'lucide-react';
import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { toast } from 'sonner';

export function Contact() {
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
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
    if (!formRef.current || isSending || isSent) return;

    try {
      setIsSending(true);

      await emailjs.sendForm(
        'service_qltawtw',
        'template_zxj40lg',
        formRef.current,
        'VG1QdNKXyJ-GqcUPa'
      );

      setIsSending(false);
      setIsSent(true);
      formRef.current.reset();

      toast.success('Message Sent Successfully', {
        description: "Thank you for reaching out. I'll get back to you as soon as possible.",
        duration: 4000,
        icon: <Check className="w-5 h-5 text-emerald-400" />
      });

      setTimeout(() => {
        setIsSent(false);
      }, 2500);

    } catch (err) {
      console.error("EmailJS Error:", err);
      setIsSending(false);
      
      toast.error('Message Failed', {
        description: "Something went wrong while sending your message. Please try again in a moment.",
        duration: 5000,
        icon: <AlertCircle className="w-5 h-5 text-red-400" />
      });
    }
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
              <a
                href="https://github.com/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-foreground hover:bg-white/5 hover:border-primary transition-all duration-300 hover-trigger"
              >
                <Github className="w-6 h-6" />
              </a>
              <a
                href="https://linkedin.com/in/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-foreground hover:bg-white/5 hover:border-primary transition-all duration-300 hover-trigger"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href="mailto:sahilnas963@gmail.com"
                className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-foreground hover:bg-white/5 hover:border-primary transition-all duration-300 hover-trigger"
              >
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
                  required
                  autoComplete="name"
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
                  required
                  autoComplete="email"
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
                  required
                  className="bg-black/20 border border-white/10 rounded-xl px-6 py-4 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300 text-foreground resize-none"
                />
              </div>

              <div className="mt-4 relative h-[60px]">
                <button
                  ref={buttonRef}
                  type="submit"
                  disabled={isSending || isSent}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  onClick={handleRipple}
                  aria-label="Send Message"
                  className={`group relative w-full h-full rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-2 overflow-hidden select-none ${
                    isSent
                      ? 'bg-emerald-600 text-white'
                      : 'bg-primary text-primary-foreground hover:bg-primary/90'
                  } disabled:opacity-80 disabled:cursor-not-allowed`}
                >
                  {isSending ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : isSent ? (
                    <>
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      >
                        <Check className="w-5 h-5" />
                      </motion.div>
                      <span>Message Sent</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}

                  <style>{`
                    .ripple {
                      position: absolute;
                      border-radius: 50%;
                      transform: scale(0);
                      animation: ripple .6s linear;
                      background: rgba(255, 255, 255, 0.35);
                      pointer-events: none;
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
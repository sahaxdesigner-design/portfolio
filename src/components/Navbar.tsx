import { motion } from 'framer-motion';
import { useScrollDirection } from '@/hooks/use-scroll-direction';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';
import logoImg from '@assets/1000831652-removebg-preview_1784220290705.png';

const NAV_ITEMS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Education', href: '#education' },
  { name: 'Certificates', href: '#certificates' },
  { name: 'Contact', href: '#contact' },
];

export function Navbar() {
  const { scrollDirection, scrollY } = useScrollDirection();
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = NAV_ITEMS.map(item => item.href.substring(1));
      let current = '';
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 3 && rect.bottom >= window.innerHeight / 3) {
            current = section;
            break;
          }
        }
      }
      if (current && current !== activeSection) setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeSection]);

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out py-4 px-6 md:px-12',
        scrollY > 50 ? 'glass shadow-lg' : 'bg-transparent'
      )}
      initial={{ y: -100 }}
      animate={{ y: scrollDirection === 'down' && scrollY > 200 ? -100 : 0 }}
      transition={{ duration: 0.4, ease: [0.33, 1, 0.68, 1] }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Brand — logo + name */}
        <motion.a
          href="#home"
          onClick={(e) => scrollTo(e, '#home')}
          className="flex items-center gap-[10px] hover-trigger flex-shrink-0 min-w-0"
          aria-label="Sahil Anas — Home"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
        >
          {/* Transparent logo — no background wrapper */}
          <img
            src={logoImg}
            alt="Sahil Anas Logo"
            className="h-[34px] md:h-[40px] w-auto object-contain flex-shrink-0"
            loading="eager"
            draggable={false}
          />

          {/* Brand name: "Sahil" white · "Anas" gold */}
          <span className="font-display font-bold text-base md:text-lg tracking-tight whitespace-nowrap select-none">
            <span className="text-white">Sahil</span>
            <span className="text-primary"> Anas</span>
          </span>
        </motion.a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => scrollTo(e, item.href)}
              className="relative text-sm font-medium hover-trigger transition-colors py-2 text-muted-foreground hover:text-foreground"
            >
              {item.name}
              {activeSection === item.href.substring(1) && (
                <motion.div
                  layoutId="navIndicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </a>
          ))}
        </nav>

        {/* Mobile menu button */}
        <div className="md:hidden flex-shrink-0">
          <button className="text-foreground p-2 hover-trigger">Menu</button>
        </div>

      </div>
    </motion.header>
  );
}

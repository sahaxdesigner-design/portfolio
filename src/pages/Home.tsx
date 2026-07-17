import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Skills } from '@/components/sections/Skills';
import { Stats } from '@/components/sections/Stats';
import { Education } from '@/components/sections/Education';
import { Certificates } from '@/components/sections/Certificates';
import { Contact } from '@/components/sections/Contact';
import logoImg from '@assets/file_00000000adc871fb89c3b977c97e1569_1784219024733.png';

export default function Home() {
  return (
    <main className="w-full flex flex-col relative z-10">
      <Hero />
      <About />
      <Skills />
      <Stats />
      <Education />
      <Certificates />
      <Contact />

      <footer className="py-12 border-t border-white/5 relative z-10 mt-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center gap-4">
          {/* Logo */}
          <img
            src={logoImg}
            alt="Sahil Anas Logo"
            className="w-14 h-14 object-contain opacity-80"
            style={{ mixBlendMode: 'screen' }}
            loading="lazy"
            draggable={false}
          />
          {/* Name */}
          <p className="font-display text-lg font-bold tracking-[0.15em] uppercase text-foreground">
            Sahil Anas
          </p>
          {/* Tagline */}
          <p className="text-sm text-muted-foreground tracking-wide">
            AI Creator&nbsp;&bull;&nbsp;Prompt Engineer&nbsp;&bull;&nbsp;Graphic Designer
          </p>
          {/* Copyright */}
          <p className="text-xs text-muted-foreground/50 mt-2">
            © {new Date().getFullYear()} Sahil Anas. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}

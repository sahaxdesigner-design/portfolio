import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import certificateGeniusAI from '@assets/Blue_Gray_Simple_Modern_Course_Certificate_1783322620338.png';
import certificate1Million from '@assets/1million-prompters-certificate.png';
import { MouseEvent } from 'react';

const CERTS = [
  {
    img: certificateGeniusAI,
    title: 'GENIUS AI — Certificate of Completion',
    subtitle: 'One-Month AI Superstar Course',
    issued: '30 March 2026',
    issuer: 'By Muhammed Bava, CEO & Co.Founder of GENIUS AI',
    accent: 'rgba(255, 204, 0, 0.6)',
    glow: 'rgba(255, 204, 0, 0.15)',
  },
  {
    img: certificate1Million,
    title: '1 Million Prompters — Certificate of Completion',
    subtitle: 'Dubai Future Foundation Initiative',
    issued: '2026',
    issuer: 'Dubai Centre for Artificial Intelligence · Dubai Future Foundation',
    accent: 'rgba(0, 100, 220, 0.6)',
    glow: 'rgba(0, 100, 220, 0.12)',
  },
];

function CertCard({ cert, index }: { cert: typeof CERTS[0]; index: number }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const background = useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, ${cert.glow}, transparent 80%)`;
  const borderGradient = useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, ${cert.accent}, transparent 80%)`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: 'easeOut', delay: index * 0.15 }}
      className="group relative w-full rounded-xl overflow-hidden hover-trigger cursor-none"
      onMouseMove={handleMouseMove}
    >
      {/* Border spotlight */}
      <motion.div
        className="absolute inset-0 z-0 transition-opacity duration-300 opacity-0 group-hover:opacity-100"
        style={{ background: borderGradient, padding: '2px' }}
      >
        <div className="absolute inset-[2px] bg-card rounded-[10px] z-0" />
      </motion.div>

      <div className="glass-card relative z-10 p-3 md:p-5 rounded-[10px] m-[2px] overflow-hidden bg-card/80 backdrop-blur-xl h-full flex flex-col">
        {/* Inner spotlight */}
        <motion.div
          className="absolute inset-0 z-10 transition-opacity duration-300 opacity-0 group-hover:opacity-100 pointer-events-none mix-blend-screen"
          style={{ background }}
        />

        {/* Certificate image */}
        <div className="relative z-20 w-full rounded-lg overflow-hidden border border-white/10 shadow-2xl">
          <img
            src={cert.img}
            alt={cert.title}
            className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-[1.02]"
          />
        </div>

        {/* Caption */}
        <div className="relative z-20 mt-5 text-center px-2 pb-1">
          <h3 className="text-base md:text-lg font-display font-bold text-foreground leading-snug">
            {cert.title}
          </h3>
          <p className="text-primary text-sm font-medium mt-1">{cert.subtitle}</p>
          <p className="text-muted-foreground text-sm mt-1">Issued: {cert.issued}</p>
          <p className="text-muted-foreground/60 text-xs mt-1">{cert.issuer}</p>
        </div>
      </div>
    </motion.div>
  );
}

export function Certificates() {
  return (
    <section id="certificates" className="py-32 relative z-10 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-primary/5 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold inline-block relative">
            Certifications
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
          </h2>
          <p className="mt-8 text-muted-foreground text-lg max-w-2xl mx-auto">
            Verified expertise in Artificial Intelligence and Prompt Engineering — recognised by global institutions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {CERTS.map((cert, i) => (
            <CertCard key={cert.title} cert={cert} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

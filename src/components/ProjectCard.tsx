import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Project } from '../data/portfolio';
import { Button } from './ui';
import { Badge } from './ui';
import { ArrowUpRight, Code2 } from 'lucide-react';
import { useCursor } from './CustomCursor';

type ProjectCardProps = {
  project: Project;
  handleAction: () => void;
};

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, handleAction }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseX = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseY = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-12deg", "12deg"]);

  const glareX = useTransform(mouseX, [-0.5, 0.5], ["100%", "-100%"]);
  const glareY = useTransform(mouseY, [-0.5, 0.5], ["100%", "-100%"]);

  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    
    // Calculate mouse position relative to card center (-0.5 to 0.5)
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    x.set((e.clientX - centerX) / rect.width);
    y.set((e.clientY - centerY) / rect.height);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.article
      ref={cardRef}
      layout
      initial={{ opacity: 0, scale: 0.96, y: 24, rotateX: 10, transformPerspective: 1000 }}
      animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.45 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="group relative overflow-visible rounded-[30px] border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl will-change-transform"
    >
      {/* Glare effect */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-20 rounded-[30px] mix-blend-overlay"
        style={{
          background: `radial-gradient(circle at center, rgba(255,255,255,0.4) 0%, transparent 60%)`,
          x: glareX,
          y: glareY,
          opacity: isHovered ? 1 : 0,
        }}
        transition={{ duration: 0.2 }}
      />
      
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100 rounded-[30px]" />
      
      <div className="overflow-hidden rounded-[24px] border border-white/10" style={{ transform: "translateZ(30px)" }}>
        <img src={project.image} alt={project.title} className="h-56 w-full object-cover transition duration-700 group-hover:scale-105" />
      </div>
      
      <div className="mt-5 flex items-center justify-between gap-3" style={{ transform: "translateZ(40px)" }}>
        <h3 className="text-2xl font-bold drop-shadow-md">{project.title}</h3>
        <Badge className="border-white/10 bg-white/5">{project.status}</Badge>
      </div>
      
      <p className="mt-3 text-sm leading-7 text-white/68" style={{ transform: "translateZ(30px)" }}>{project.description}</p>
      
      <div className="mt-4 flex flex-wrap gap-2" style={{ transform: "translateZ(35px)" }}>
        {project.tech.map((item) => <Badge key={item} className="bg-white/[0.03] text-white/65">{item}</Badge>)}
      </div>
      
      <ul className="mt-4 grid gap-2 text-sm text-white/65" style={{ transform: "translateZ(30px)" }}>
        {project.features.map((feature) => (
          <li key={feature} className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_16px_rgba(94,234,212,0.8)]" />
            {feature}
          </li>
        ))}
      </ul>
      
      <div className="mt-5 flex gap-3 relative z-30" style={{ transform: "translateZ(50px)" }}>
        <Button variant="neon" size="sm" onClick={handleAction}>
          <a href={project.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2">
            Live preview <ArrowUpRight className="h-4 w-4" />
          </a>
        </Button>
        <Button variant="ghost" size="sm" onClick={handleAction}>
          <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2">
            GitHub <Code2 className="h-4 w-4" />
          </a>
        </Button>
      </div>
    </motion.article>
  );
};

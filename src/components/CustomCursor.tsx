import React, { createContext, useContext, useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export type CursorVariant = 'default' | 'button' | 'project' | 'link' | 'text';

type CursorContextType = {
  setCursorVariant: (variant: CursorVariant) => void;
};

const CursorContext = createContext<CursorContextType>({
  setCursorVariant: () => {},
});

export const useCursor = () => useContext(CursorContext);

export const CursorProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [variant, setCursorVariant] = useState<CursorVariant>('default');

  return (
    <CursorContext.Provider value={{ setCursorVariant }}>
      {children}
      <CustomCursor variant={variant} />
    </CursorContext.Provider>
  );
};

const CustomCursor = ({ variant }: { variant: CursorVariant }) => {
  const { setCursorVariant } = useCursor();
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Core follows exactly
  const coreX = useSpring(mouseX, { stiffness: 1000, damping: 50, mass: 0.1 });
  const coreY = useSpring(mouseY, { stiffness: 1000, damping: 50, mass: 0.1 });

  // Ring follows with elasticity
  const ringX = useSpring(mouseX, { stiffness: 150, damping: 20, mass: 0.6 });
  const ringY = useSpring(mouseY, { stiffness: 150, damping: 20, mass: 0.6 });

  const [isVisible, setIsVisible] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    // Check if it's a touch device
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouch(true);
      return;
    }

    const updateMousePosition = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const closestAnchor = target.closest('a');
      const closestButton = target.closest('button');
      const closestProject = target.closest('article'); // Project cards are <article>
      
      const isText = ['P', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'SPAN', 'PRE'].includes(target.tagName);
      const isInput = ['INPUT', 'TEXTAREA'].includes(target.tagName);

      if (closestProject) {
        setCursorVariant('project');
      } else if (closestButton) {
        setCursorVariant('button');
      } else if (closestAnchor) {
        setCursorVariant('link');
      } else if (isInput || isText) {
        setCursorVariant('text');
      } else {
        setCursorVariant('default');
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY, isVisible, setCursorVariant]);

  if (isTouch) return null;

  const coreVariants = {
    default: { height: 8, width: 8, backgroundColor: 'rgba(94, 234, 212, 1)', borderRadius: '50%' },
    button: { height: 0, width: 0, backgroundColor: 'rgba(94, 234, 212, 0)', borderRadius: '50%' },
    project: { height: 0, width: 0, backgroundColor: 'rgba(94, 234, 212, 0)', borderRadius: '50%' },
    link: { height: 12, width: 12, backgroundColor: 'rgba(217, 70, 239, 1)', borderRadius: '50%' },
    text: { height: 24, width: 2, backgroundColor: 'rgba(94, 234, 212, 1)', borderRadius: '4px' },
  };

  const ringVariants = {
    default: { height: 36, width: 36, borderColor: 'rgba(94, 234, 212, 0.4)', backgroundColor: 'transparent', borderRadius: '50%' },
    button: { height: 56, width: 56, borderColor: 'rgba(94, 234, 212, 0.8)', backgroundColor: 'rgba(94, 234, 212, 0.1)', borderRadius: '50%' },
    project: { height: 80, width: 80, borderColor: 'rgba(217, 70, 239, 0.6)', backgroundColor: 'rgba(217, 70, 239, 0.1)', borderRadius: '50%' },
    link: { height: 44, width: 44, borderColor: 'rgba(217, 70, 239, 0.6)', backgroundColor: 'transparent', borderRadius: '50%' },
    text: { height: 48, width: 48, borderColor: 'rgba(94, 234, 212, 0.1)', backgroundColor: 'transparent', borderRadius: '50%' },
  };

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[99999] overflow-hidden"
      style={{ opacity: isVisible ? 1 : 0, transition: 'opacity 0.3s' }}
    >
      {/* Ring */}
      <motion.div
        className="absolute left-0 top-0 pointer-events-none"
        style={{ x: ringX, y: ringY }}
      >
        <motion.div
          className="absolute flex items-center justify-center border mix-blend-screen backdrop-blur-[1px] -translate-x-1/2 -translate-y-1/2"
          variants={ringVariants}
          animate={variant}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: variant === 'project' ? 1 : 0, scale: variant === 'project' ? 1 : 0.8 }}
            transition={{ duration: 0.2 }}
            className="text-[10px] font-bold uppercase tracking-widest text-fuchsia-300 shadow-black drop-shadow-md"
          >
            View
          </motion.span>
        </motion.div>
      </motion.div>

      {/* Core */}
      <motion.div
        className="absolute left-0 top-0 pointer-events-none"
        style={{ x: coreX, y: coreY }}
      >
        <motion.div
          className="absolute mix-blend-screen shadow-[0_0_12px_rgba(94,234,212,0.9)] -translate-x-1/2 -translate-y-1/2"
          variants={coreVariants}
          animate={variant}
          transition={{ type: 'spring', stiffness: 500, damping: 28 }}
        />
      </motion.div>
    </div>
  );
};

'use client';

import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  strength?: number;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  cursorLabel?: string;
  cursorTone?: 'volt' | 'signal' | 'neutral';
  ariaLabel?: string;
  href?: string;
}

export function MagneticButton({
  children,
  className = '',
  innerClassName = '',
  strength = 0.28,
  onClick,
  type = 'button',
  disabled = false,
  cursorLabel,
  cursorTone = 'volt',
  ariaLabel,
  href,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawInnerX = useMotionValue(0);
  const rawInnerY = useMotionValue(0);

  const springConfig = { stiffness: 260, damping: 20, mass: 0.5 };
  const x = useSpring(rawX, springConfig);
  const y = useSpring(rawY, springConfig);
  const innerX = useSpring(rawInnerX, { stiffness: 320, damping: 24, mass: 0.4 });
  const innerY = useSpring(rawInnerY, { stiffness: 320, damping: 24, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);

    rawX.set(relX * strength);
    rawY.set(relY * strength);
    rawInnerX.set(relX * (strength * 0.45));
    rawInnerY.set(relY * (strength * 0.45));
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    rawInnerX.set(0);
    rawInnerY.set(0);
  };

  const dataAttrs: Record<string, string | undefined> = {
    'data-cursor': cursorLabel,
    'data-cursor-tone': cursorLabel ? cursorTone : undefined,
  };

  const content = (
    <motion.span
      style={{ x: innerX, y: innerY }}
      className={`inline-flex items-center justify-center gap-2.5 ${innerClassName}`}
    >
      {children}
    </motion.span>
  );

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          aria-label={ariaLabel}
          onClick={onClick}
          className={className}
          {...dataAttrs}
        >
          {content}
        </a>
      ) : (
        <button
          type={type}
          disabled={disabled}
          aria-label={ariaLabel}
          onClick={onClick}
          className={className}
          {...dataAttrs}
        >
          {content}
        </button>
      )}
    </motion.div>
  );
}

import { motion } from 'motion/react';
import React, { ReactNode, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { trackWhatsAppClick } from '../utils/analytics';

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  key?: React.Key;
}

export const FadeIn = ({ children, delay = 0, duration = 0.8, className = '', direction = 'up' }: FadeInProps) => {
  const directions = {
    up: { y: 25, x: 0 },
    down: { y: -25, x: 0 },
    left: { x: 25, y: 0 },
    right: { x: -25, y: 0 },
    none: { x: 0, y: 0 }
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...directions[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const Button = ({
  children,
  href,
  onClick,
  className = '',
  type,
  target,
  ctaLocation = 'button',
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  target?: string;
  ctaLocation?: string;
}) => {
  const baseStyle =
    "inline-flex items-center justify-center px-8 py-4 bg-brand-olive-dark text-white rounded-md font-medium text-sm sm:text-base tracking-wide transition-all duration-300 hover:bg-brand-pink-accessible hover:shadow-lg hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink-accessible focus-visible:ring-offset-2 focus-visible:ring-offset-brand-offwhite cursor-pointer";

  const handleClick = () => {
    if (href && href.includes('wa.me')) {
      trackWhatsAppClick(ctaLocation);
    }
    if (onClick) onClick();
  };

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={target === '_blank' ? 'noopener noreferrer' : undefined}
        onClick={handleClick}
        className={`${baseStyle} ${className}`}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={handleClick} className={`${baseStyle} ${className}`}>
      {children}
    </button>
  );
};

export const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 400);
    };
    window.addEventListener("scroll", toggleVisibility, { passive: true });
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0.8 }}
      onClick={scrollToTop}
      tabIndex={isVisible ? 0 : -1}
      aria-hidden={!isVisible}
      className={`fixed bottom-6 right-6 p-3.5 rounded-full bg-brand-olive-dark text-white shadow-xl hover:bg-brand-pink-accessible transition-all z-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink-light ${
        !isVisible ? 'pointer-events-none' : 'cursor-pointer'
      }`}
      aria-label="Voltar ao topo"
    >
      <ArrowUp size={20} aria-hidden="true" />
    </motion.button>
  );
};

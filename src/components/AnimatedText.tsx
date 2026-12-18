import { motion } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  mode?: 'words' | 'chars';
  immediate?: boolean;
  delay?: number;
  stagger?: number;
  gradient?: boolean;
  className?: string;
  itemClassName?: string;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function AnimatedText({
  text,
  mode = 'words',
  immediate = false,
  delay = 0,
  stagger,
  gradient = false,
  className = '',
  itemClassName = '',
}: AnimatedTextProps) {
  const stepDelay = stagger ?? (mode === 'chars' ? 0.028 : 0.045);

  if (mode === 'chars') {
    const chars = Array.from(text);
    const totalChars = Math.max(1, chars.length - 1);

    return (
      <span aria-label={text} className={`inline-block ${className}`}>
        {chars.map((char, idx) => {
          const gradientStyle = gradient
            ? {
                backgroundImage:
                  'linear-gradient(90deg, #EC4899 0%, #7C3AED 55%, #4F46E5 100%)',
                backgroundSize: `${chars.length * 100}% 100%`,
                backgroundPosition: `${(idx / totalChars) * 100}% 0%`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }
            : undefined;

          return (
            <motion.span
              key={`${char}-${idx}`}
              aria-hidden="true"
              style={gradientStyle}
              initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
              {...(immediate
                ? { animate: { opacity: 1, y: 0, filter: 'blur(0px)' } }
                : {
                    whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
                    viewport: { once: true, amount: 0.4 },
                  })}
              transition={{
                duration: 0.38,
                delay: delay + idx * stepDelay,
                ease: EASE_OUT_EXPO,
              }}
              className={`inline-block ${char === ' ' ? 'w-[0.28em]' : ''} ${itemClassName}`}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          );
        })}
      </span>
    );
  }

  const words = text.split(' ');
  return (
    <span aria-label={text} className={`inline ${className}`}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          aria-hidden="true"
          initial={{ opacity: 0.12, y: 8 }}
          {...(immediate
            ? { animate: { opacity: 1, y: 0 } }
            : {
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true, amount: 0.3 },
              })}
          transition={{
            duration: 0.4,
            delay: delay + idx * stepDelay,
            ease: EASE_OUT_EXPO,
          }}
          className={`inline-block mr-[0.26em] last:mr-0 ${itemClassName}`}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

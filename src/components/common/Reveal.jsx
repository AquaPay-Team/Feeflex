import { useInView } from '@/hooks/useInView.js';

const VARIANT_CLASSES = {
  'fade-up': {
    hidden: 'opacity-0 translate-y-6',
    visible: 'opacity-100 translate-y-0',
  },
  'fade-scale': {
    hidden: 'opacity-0 scale-[0.94] translate-y-3',
    visible: 'opacity-100 scale-100 translate-y-0',
  },
  'slide-left': {
    hidden: 'opacity-0 -translate-x-6',
    visible: 'opacity-100 translate-x-0',
  },
  'slide-right': {
    hidden: 'opacity-0 translate-x-6',
    visible: 'opacity-100 translate-x-0',
  },
  'blur-in': {
    hidden: 'opacity-0 translate-y-3 blur-[6px]',
    visible: 'opacity-100 translate-y-0 blur-0',
  },
  'flip-up': {
    hidden: 'opacity-0 translate-y-6 rotate-x-12 scale-[0.97]',
    visible: 'opacity-100 translate-y-0 rotate-x-0 scale-100',
  },
};

/**
 * Multi-variant scroll reveal wrapper for distinct text and card entrances.
 *
 * @param {object} props
 * @param {import('react').ReactNode} props.children
 * @param {'fade-up' | 'fade-scale' | 'slide-left' | 'slide-right' | 'blur-in' | 'flip-up'} [props.variant='fade-up']
 * @param {number} [props.delay=0]
 * @param {string} [props.className='']
 */
export default function Reveal({ children, variant = 'fade-up', delay = 0, className = '' }) {
  const [ref, isVisible] = useInView();
  const styles = VARIANT_CLASSES[variant] || VARIANT_CLASSES['fade-up'];

  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:filter-none motion-reduce:transition-none ${
        isVisible ? styles.visible : styles.hidden
      } ${className}`}
    >
      {children}
    </div>
  );
}

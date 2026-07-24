import React, { Children, cloneElement, forwardRef, isValidElement, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import './CardSwap.css';

export const Card = forwardRef(({ customClass, children, ...rest }, ref) => (
  <div ref={ref} {...rest} className={`card ${customClass ?? ''} ${rest.className ?? ''}`.trim()}>
    {children}
  </div>
));
Card.displayName = 'Card';

const VISIBLE_STACK = 3; // Maximum visible cards stacked behind front card

const CardSwap = ({
  width = 440,
  height = 320,
  cardDistance = 24,
  verticalDistance = 24,
  delay = 5000,
  pauseOnHover = true,
  onCardClick,
  reverse = false,
  children
}) => {
  const childArr = useMemo(() => Children.toArray(children), [children]);
  const [order, setOrder] = useState(() => Array.from({ length: childArr.length }, (_, i) => i));
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const isSwappingRef = useRef(false);

  // Responsive screen check
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Auto swap timer
  useEffect(() => {
    if (order.length < 2 || isHovered) return;

    const interval = setInterval(() => {
      handleSwap();
    }, delay);

    return () => clearInterval(interval);
  }, [order.length, isHovered, delay]);

  const handleSwap = () => {
    if (isSwappingRef.current || order.length < 2) return;
    isSwappingRef.current = true;

    setOrder((prevOrder) => {
      const [front, ...rest] = prevOrder;
      return [...rest, front];
    });

    setTimeout(() => {
      isSwappingRef.current = false;
    }, 400);
  };

  const getSlotStyle = (positionIndex, total) => {
    const dir = reverse ? -1 : 1;
    const clampedIndex = Math.min(positionIndex, VISIBLE_STACK);
    const isHidden = positionIndex > VISIBLE_STACK;

    // Use smaller offset values on mobile to prevent right-edge overflow
    const distX = isMobile ? Math.min(cardDistance, 10) : cardDistance;
    const distY = isMobile ? Math.min(verticalDistance, 16) : verticalDistance;

    return {
      x: clampedIndex * distX * dir,
      y: -clampedIndex * distY,
      scale: 1 - clampedIndex * 0.04,
      opacity: isHidden ? 0 : 1 - clampedIndex * 0.1,
      zIndex: total - positionIndex,
      pointerEvents: positionIndex === 0 ? 'auto' : 'none'
    };
  };

  return (
    <div
      className={`card-swap-wrapper ${reverse ? 'reverse' : ''}`}
      onMouseEnter={() => pauseOnHover && setIsHovered(true)}
      onMouseLeave={() => pauseOnHover && setIsHovered(false)}
    >
      <div className="card-swap-container">
        {order.map((childIndex, positionIndex) => {
          const child = childArr[childIndex];
          if (!isValidElement(child)) return null;

          const isFront = positionIndex === 0;
          const slotStyle = getSlotStyle(positionIndex, childArr.length);

          return (
            <motion.div
              key={child.key ?? childIndex}
              className="card-swap-item-wrapper"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: slotStyle.zIndex
              }}
              animate={{
                x: slotStyle.x,
                y: slotStyle.y,
                scale: slotStyle.scale,
                opacity: slotStyle.opacity
              }}
              transition={{
                duration: 0.45,
                ease: [0.25, 1, 0.5, 1]
              }}
              drag={isFront}
              dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
              dragElastic={0.6}
              onDragEnd={(e, info) => {
                const distance = Math.hypot(info.offset.x, info.offset.y);
                if (distance > 40) {
                  handleSwap();
                }
              }}
              onClick={() => {
                if (isFront) {
                  child.props.onClick?.();
                  onCardClick?.(childIndex);
                }
              }}
            >
              {cloneElement(child, {
                style: {
                  width: '100%',
                  height: '100%',
                  ...(child.props.style ?? {})
                }
              })}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default CardSwap;

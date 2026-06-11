import { useMotionValue, useSpring, useTransform } from "framer-motion";
import React from "react";

export function useMousePosition(
  rangeX = [-300, 300],
  rangeY = [-300, 300],
  rotateXRange = [12, -12],
  rotateYRange = [-12, 12],
  springConfig = { stiffness: 150, damping: 20 }
) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, rangeY, rotateXRange);
  const rotateY = useTransform(mouseX, rangeX, rotateYRange);

  const springX = useSpring(rotateX, springConfig);
  const springY = useSpring(rotateY, springConfig);

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const x = event.clientX - rect.left - width / 2;
    const y = event.clientY - rect.top - height / 2;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return {
    springX,
    springY,
    handleMouseMove,
    handleMouseLeave
  };
}
export { useMousePosition as useMouseParallax };

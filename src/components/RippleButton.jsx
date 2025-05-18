// RippleButton.jsx
import React, { useRef } from "react";
function RippleButton({ children, onClick, className, rippleColor = "rgba(255, 255, 255, 0.7)", ...rest }) {
  const buttonRef = useRef(null);
  const createRipple = (event) => {
    const button = buttonRef.current;
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;
    const rect = button.getBoundingClientRect();
    const circle = document.createElement("span");
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - rect.left - radius}px`;
    circle.style.top = `${event.clientY - rect.top - radius}px`;
    circle.style.backgroundColor = rippleColor;
    circle.className = "ripple";
    button.querySelector(".ripple")?.remove();
    button.appendChild(circle);
  };
  const handleClick = (e) => {
    createRipple(e);
    onClick?.(e);
  };
  return (
    <button
      ref={buttonRef}
      onClick={handleClick}
      className={`relative overflow-hidden ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
export default RippleButton;
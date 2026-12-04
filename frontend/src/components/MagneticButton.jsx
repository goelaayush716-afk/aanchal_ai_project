import { useRef } from 'react';
import { Link } from 'react-router-dom';

export default function MagneticButton({
  children,
  className = 'btn btn-primary',
  magnetic = true,
  to,
  href,
  onClick,
  style,
  type = 'button',
}) {
  const elRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!magnetic || !elRef.current) return;
    const rect = elRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    elRef.current.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
  };

  const handleMouseLeave = () => {
    if (!magnetic || !elRef.current) return;
    elRef.current.style.transform = 'translate(0, 0)';
  };

  const handleClick = (e) => {
    const el = elRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
      el.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    }

    if (onClick) onClick(e);
  };

  const combinedClass = `${className}${magnetic ? ' magnetic' : ''}`;

  if (to) {
    return (
      <Link
        ref={elRef}
        to={to}
        className={combinedClass}
        style={style}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
      >
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        ref={elRef}
        href={href}
        className={combinedClass}
        style={style}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={elRef}
      type={type}
      className={combinedClass}
      style={style}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
    >
      {children}
    </button>
  );
}

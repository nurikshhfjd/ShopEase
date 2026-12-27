export default function Card({ children, className = "", ...props }) {
  return <article className={`common-card ${className}`.trim()} {...props}>{children}</article>;
}

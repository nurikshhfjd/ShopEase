export default function Button({ children, variant = "primary", className = "", ...props }) {
  return <button className={`common-button common-button-${variant} ${className}`.trim()} {...props}>{children}</button>;
}

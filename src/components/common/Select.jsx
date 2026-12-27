export default function Select({ children, className = "", ...props }) {
  return <select className={`common-select ${className}`.trim()} {...props}>{children}</select>;
}

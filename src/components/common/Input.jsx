import { forwardRef } from "react";

const Input = forwardRef(function Input({ value, defaultValue, onChange, ...props }, ref) {
  const controlled = value !== undefined;
  const handleChange = (event) => onChange?.(event.currentTarget.value, event);
  return controlled
    ? <input {...props} ref={ref} value={value} onChange={handleChange} />
    : <input {...props} ref={ref} defaultValue={defaultValue} onChange={handleChange} />;
});

export default Input;

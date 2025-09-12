import { cn } from "@/lib/utils";
import { ChangeEventHandler, InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  value: string;
  onChange: ChangeEventHandler<HTMLInputElement>;
}

const Input = ({
  value,
  placeholder,
  onChange,
  className,
  disabled,
  ...props
}: InputProps) => {
  return (
    <input
      type="text"
      disabled={disabled}
      className={cn(
        "dark:placeholder:text-grey/50 placeholder:text-darkbg/50 text-md border-darkbg/50 mt-3 min-h-8 w-full rounded-lg border-2 bg-transparent px-4 py-2 placeholder:text-sm focus:outline-none dark:border-white/50",
        className
      )}
      value={value}
      placeholder={placeholder}
      onChange={onChange}
      {...props} // ✅ allows all other valid <input> props (id, name, autoComplete, etc.)
    />
  );
};

export default Input;

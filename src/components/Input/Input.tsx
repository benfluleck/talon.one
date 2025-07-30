import { FC } from "react";

type InputProps = {
  value: string;
  placeholder: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
};

const Input: FC<InputProps> = ({ value, onChange, placeholder }) => (
  <input
    type="text"
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    className="mt-2  p-2 w-full max-w-[400px] rounded-md border border-gray-300"
  />
);

export default Input;

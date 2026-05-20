import { Button as FlowBiteButton } from "flowbite-react";
import type { ReactNode } from "react";

interface IProps {
  children: ReactNode;
  color?: string;
  type?: "button" | "submit" | "reset";
  className: string;
  disabled?: boolean;
}

const Button = ({ children, type, className, color, disabled }: IProps) => {
  return (
    <FlowBiteButton
      type={type ? type : "button"}
      className={`${className} cursor-pointer hover:opacity-65`}
      color={color}
      disabled={disabled}
    >
      {children}
    </FlowBiteButton>
  );
};

export default Button;

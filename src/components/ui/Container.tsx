
import type { ReactNode } from "react";

type ContainerSize = "default" | "wide" | "narrow";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  size?: ContainerSize;
  as?: "div" | "section" | "main";
}

const sizeClasses: Record<ContainerSize, string> = {
  default: "max-w-6xl",
  wide: "max-w-7xl",
  narrow: "max-w-3xl",
};

export default function Container({
  children,
  className = "",
  size = "default",
  as: Element = "div",
}: ContainerProps) {
  return (
    <Element
      className={`
        mx-auto
        w-full
        px-6
        sm:px-8
        lg:px-12
        ${sizeClasses[size]}
        ${className}
      `}
    >
      {children}
    </Element>
  );
}

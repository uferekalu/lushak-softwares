import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ContainerProps = HTMLAttributes<HTMLDivElement>;

export default function Container({ className, children, ...props }: ContainerProps) {
  return (
    <div className={cn("container mx-auto px-6", className)} {...props}>
      {children}
    </div>
  );
}

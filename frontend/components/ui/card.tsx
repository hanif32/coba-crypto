// d:/file hanif/cobatrader/frontend/components/ui/card.tsx
import * as React from "react";
import { cn } from "../../lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {}

function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border bg-white shadow-md dark:bg-gray-900 dark:border-gray-800",
        className
      )}
      {...props}
    />
  );
}

export interface CardHeaderProps
  extends React.HTMLAttributes<HTMLDivElement> {}

function CardHeader({ className, ...props }: CardHeaderProps) {
  return (
    <div className={cn("p-4 border-b dark:border-gray-800", className)} {...props} />
  );
}

export interface CardContentProps
  extends React.HTMLAttributes<HTMLDivElement> {}

function CardContent({ className, ...props }: CardContentProps) {
  return (
    <div className={cn("p-4", className)} {...props} />
  );
}

export interface CardFooterProps
  extends React.HTMLAttributes<HTMLDivElement> {}

function CardFooter({ className, ...props }: CardFooterProps) {
  return (
    <div className={cn("p-4 border-t dark:border-gray-800", className)} {...props} />
  );
}

export interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {}

function CardTitle({ className, ...props }: CardTitleProps) {
  return (
    <h3 className={cn("text-lg font-semibold", className)} {...props} />
  );
}

export { CardTitle }; // Jangan lupa export


export {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
};

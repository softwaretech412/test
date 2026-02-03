import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "header" | "auth";
  className?: string;
  showLink?: boolean;
}

export const Logo = ({ variant = "header", className, showLink = true }: LogoProps) => {
  const logoContent = (
    <>
      {variant === "header" ? (
        <div className={cn("flex items-center gap-2", className)}>
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <span className="text-lg font-bold text-primary-foreground">A</span>
          </div>
          <span className="text-xl font-bold tracking-tight">
            AVX<span className="text-primary">.</span>
          </span>
        </div>
      ) : (
        <div className={cn("flex flex-col items-center", className)}>
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M30 5L55 50H5L30 5Z" stroke="hsl(var(--primary))" strokeWidth="2" fill="none"/>
            <path d="M30 15L45 45H15L30 15Z" stroke="hsl(var(--primary))" strokeWidth="2" fill="none"/>
            <path d="M30 25L37 40H23L30 25Z" fill="hsl(var(--primary))"/>
          </svg>
          <p className="text-primary font-bold text-xl tracking-wider mt-2 text-center">AVX</p>
        </div>
      )}
    </>
  );

  if (showLink && variant === "header") {
    return (
      <Link to="/" className="flex items-center">
        {logoContent}
      </Link>
    );
  }

  return <>{logoContent}</>;
};

import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'danger';
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(
                    "font-bold py-3 px-6 border-2 border-black shadow-neobrutal transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none active:translate-x-[4px] active:translate-y-[4px] disabled:opacity-50 disabled:pointer-events-none rounded-base",
                    variant === 'primary' && "bg-main text-black hover:bg-main-accent",
                    variant === 'secondary' && "bg-white text-black hover:bg-gray-100",
                    variant === 'outline' && "bg-transparent text-black hover:bg-main hover:text-black",
                    variant === 'danger' && "bg-red-500 text-white hover:bg-red-600",
                    className
                )}
                {...props}
            />
        );
    }
);
Button.displayName = "Button";

export { Button };

import NextLink from "next/link";

import { cn } from "@/lib/utils";

interface LinkProps extends React.ComponentPropsWithoutRef<typeof NextLink> {
  external?: boolean;
}

export function Link({ className, external, ...props }: LinkProps) {
  return (
    <NextLink
      className={cn(
        "text-primary underline-offset-4 transition-[color,text-decoration] duration-[var(--duration-fast)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className
      )}
      {...(external ? { rel: "noopener noreferrer", target: "_blank" } : {})}
      {...props}
    />
  );
}

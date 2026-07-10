import { cn } from "@/lib/utils";

type HeadingLevel = "display" | 1 | 2 | 3;

const headingStyles: Record<HeadingLevel, string> = {
  display: "text-display",
  1: "text-h1",
  2: "text-h2",
  3: "text-h3",
};

const headingElements: Record<HeadingLevel, "h1" | "h2" | "h3"> = {
  display: "h1",
  1: "h1",
  2: "h2",
  3: "h3",
};

interface HeadingProps extends React.ComponentPropsWithoutRef<"h1"> {
  level?: HeadingLevel;
}

export function Heading({
  level = 1,
  className,
  ...props
}: HeadingProps) {
  const Component = headingElements[level];

  return (
    <Component
      className={cn(headingStyles[level], className)}
      {...props}
    />
  );
}

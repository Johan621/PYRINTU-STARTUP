import { cn } from "@/lib/utils";

type TextVariant = "body" | "small" | "caption";

const textStyles: Record<TextVariant, string> = {
  body: "text-body",
  small: "text-small",
  caption: "text-caption text-muted-foreground",
};

type TextElement = "p" | "span" | "div";

interface TextProps extends React.ComponentPropsWithoutRef<"p"> {
  variant?: TextVariant;
  as?: TextElement;
}

export function Text({
  variant = "body",
  as: Component = "p",
  className,
  ...props
}: TextProps) {
  return (
    <Component className={cn(textStyles[variant], className)} {...props} />
  );
}

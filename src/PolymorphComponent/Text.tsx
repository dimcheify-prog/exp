import { type BoxProps, Box } from "./PolymorphicComponent";
import { type ElementType } from "react";

type Size = "sm" | "md" | "lg";

type ButtonBaseProps = {
  size?: Size;
};

type ButtonProps<C extends ElementType> = BoxProps<C, ButtonBaseProps>;

export const Button = <C extends ElementType>({children, component, ...rest}: ButtonProps<C>) => {
  return (
    <Box component={component || 'button'} {...rest as any}>
      {children}
    </Box>
  );
};

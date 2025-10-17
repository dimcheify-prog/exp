import { type BoxProps, Box } from "./PolymorphicComponent";
import { type ElementType } from "react";

type Size = "sm" | "md" | "lg";

type ButtonBaseProps = {
  size?: Size;
};

type ButtonProps<C extends ElementType> = BoxProps<C, ButtonBaseProps>;

export const Button = <C extends ElementType>(props: ButtonProps<C>) => {
  const { children, component, ...rest } = props;
  return (
    <Box component={component} {...rest}>
      {children}
    </Box>
  );
};

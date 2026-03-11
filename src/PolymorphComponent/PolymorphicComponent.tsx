import type {
  ComponentPropsWithoutRef,
  ElementType,
  PropsWithChildren,
} from "react";

// component type only
export type BoxComponentProps<C extends ElementType> = {
  component?: C;
};

export type BoxProps<C extends ElementType, P = {}> = PropsWithChildren &
  BoxComponentProps<C> &
  Omit<ComponentPropsWithoutRef<C>, keyof BoxComponentProps<C> & keyof P> &
  P;

export const Box = <C extends ElementType = "div", P = {}>({
  component,
  children,
  ...rest
}: BoxProps<C, P>) => {
  const Component = component || "div";
  return <Component {...rest}>{children}</Component>;
};

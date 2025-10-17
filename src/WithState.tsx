import {useState} from "react";
import * as React from "react";

function WithState<StateValue>({
                                 children,
                                 initialState,
                               }: {
  initialState?: StateValue | (() => StateValue);
  children: (
    state: StateValue | undefined,
    setState: React.Dispatch<React.SetStateAction<StateValue | undefined>>
  ) => React.ReactNode;
}) {
  const [state, setState] = useState<StateValue | undefined>(initialState);
  return children(state, setState);
}
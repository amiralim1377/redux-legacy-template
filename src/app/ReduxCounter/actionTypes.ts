export const INCREMENT = "INCREMENT";
export const DECREMENT = "DECREMENT";
export const RESET = "RESET";

export type CounterActionTypes =
  | typeof INCREMENT
  | typeof DECREMENT
  | typeof RESET;

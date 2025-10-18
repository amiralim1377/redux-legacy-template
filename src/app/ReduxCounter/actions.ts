import { INCREMENT, DECREMENT, RESET, CounterActionTypes } from "./actionTypes";

export interface IncrementAction {
  type: typeof INCREMENT;
}
export interface DecrementAction {
  type: typeof DECREMENT;
}
export interface ResetAction {
  type: typeof RESET;
}

export type CounterActions = IncrementAction | DecrementAction | ResetAction;

// action creators
export const increment = (): IncrementAction => ({ type: INCREMENT });
export const decrement = (): DecrementAction => ({ type: DECREMENT });
export const reset = (): ResetAction => ({ type: RESET });

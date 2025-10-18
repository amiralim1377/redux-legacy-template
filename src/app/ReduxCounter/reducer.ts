import { INCREMENT, DECREMENT, RESET, CounterActionTypes } from "./actionTypes";
import { CounterActions } from "./actions";

export interface CounterState {
  count: number;
}

const initialState: CounterState = {
  count: 0,
};

export function counterReducer(
  state: CounterState = initialState,
  action: CounterActions
): CounterState {
  switch (action.type as CounterActionTypes) {
    case INCREMENT:
      return { ...state, count: state.count + 1 };
    case DECREMENT:
      return { ...state, count: state.count - 1 };
    case RESET:
      return { ...state, count: 0 };
    default:
      return state;
  }
}

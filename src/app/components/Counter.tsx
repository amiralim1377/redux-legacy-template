"use client";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { CounterState } from "../ReduxCounter/reducer";
import { increment, decrement, reset } from "../ReduxCounter/actions";

export default function Counter() {
  const dispatch = useDispatch();
  const count = useSelector((state: CounterState) => state.count);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-10 rounded-xl shadow-lg flex flex-col items-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-6">
          Counter: {count}
        </h1>
        <div className="flex gap-4">
          <button
            onClick={() => dispatch(increment())}
            className="px-6 py-3 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition"
          >
            + Increment
          </button>
          <button
            onClick={() => dispatch(decrement())}
            className="px-6 py-3 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition"
          >
            - Decrement
          </button>
          <button
            onClick={() => dispatch(reset())}
            className="px-6 py-3 bg-gray-500 text-white rounded-lg font-semibold hover:bg-gray-600 transition"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

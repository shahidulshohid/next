"use client"

import { createContext, useReducer } from "react";
import ComponentA from "../componentA/page";

export const counterContext = createContext<any>(null)


const initialState = 0;
const reducer = (state: any, action: any) => {
  switch (action) {
    case "increment":
      return state + 1;
    case "decrement":
      return state - 1
    default:
      return state;
  }
}

function Component() {
  const [count, dispatch] = useReducer(reducer, initialState)
  return (
    <div>
      <div>Count: {count} </div>
      <counterContext.Provider value={{countDispatch: dispatch}}>
        <ComponentA />
      </counterContext.Provider>
    </div>
  )
}

export default Component

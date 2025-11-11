"use client"

import { useReducer } from "react"
const initialState = 0;
const reducer = (state: any, action: any) => {
    switch (action) {
        case "increment":
            return state + 1;
        case "decrement":
            return state - 1;
        default: return state;
    }
}

export default function Counter() {
    const [count, dispatch] = useReducer(reducer, initialState)
    return (
        <div>
            <div className="mb-5 text-2xl">Count : {count}</div>
            <button onClick={() => dispatch('increment')} type="button" className="px-4 py-2 bg-green-500 rounded-lg text-white">Increment</button>
            <button onClick={() => dispatch('decrement')} type="button" className="px-4 py-2 bg-red-500 rounded-lg text-white">Decrement</button>
            {
                (count / 2 === 0) ? <p>Even Number</p> : <p>Odd number</p>
            }
        </div>
    )
}
"use client"

import { useReducer } from "react"
const initialState = {
    counter: 0,
    counter2: 0
};
const reducer = (state: any, action: any) => {
    console.log(state)
    switch (action.type) {
        case "increment":
            return { ...state, counter: state.counter + action.value };
        case "decrement":
            return {
                ...state, counter: state.counter > 0 ? state.counter - action.value : state.counter
            }
        case "increment2":
            return { ...state, counter2: state.counter2 + action.value };
        case "decrement2":
            return {
                ...state, counter2: state.counter2 > 0 ? state.counter2 - action.value : state.counter2
            }
        default:
            return state;
    }
}


export default function Counter() {
    const [count, dispatch] = useReducer(reducer, initialState)
    return (
        <div>
            <div className="mb-5 text-2xl"> Count : {count.counter} </div>
            <div>
                <button onClick={() => dispatch(
                    {
                        type: "increment",
                        value: 1,
                    }
                )} type="button" className="px-4 py-2 bg-green-500 rounded-lg text-white">Increment by 1</button>
                <button onClick={() => dispatch(
                    {
                        type: "increment",
                        value: 5,
                    }
                )} type="button" className="px-4 py-2 bg-red-500 rounded-lg text-white">Increment by 5</button>
            </div>
            <div className="my-5 text-2xl"> Count : {count.counter2} </div>
            <div>
                <button onClick={() => dispatch(
                    {
                        type: "increment2",
                        value: 1,
                    }
                )} type="button" className="px-4 py-2 bg-green-500 rounded-lg text-white">Increment2 by 1</button>
                <button onClick={() => dispatch(
                    {
                        type: "increment2",
                        value: 5,
                    }
                )} type="button" className="px-4 py-2 bg-red-500 rounded-lg text-white">Increment2 by 5</button>
            </div>
        </div>
    )
}
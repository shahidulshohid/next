
"use client"
import React, { useEffect, useReducer } from 'react'

const initialState = {
    loading: true,
    error: " ",
    post: {},
}

const reducer = (state: any, action: any) => {
    switch (action.type) {
        case "SUCCESS":
            return {
                loading: false,
                post: action.result,
                error: " "
            }
        case "ERROR":
            return {
                loading: false,
                post: {},
                error: "There was a problem fetching!",
            }
        default:
            return state;

    }
}

function GetPost2() {
    const [state, dispatch] = useReducer(reducer, initialState)

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts/1')
            .then(response => response.json())
            .then((data) => {
                dispatch({
                    type: "SUCCESS",
                    result: data,
                })
            })
            .catch(() => {
                dispatch({
                    type: "ERROR"
                });
            })

    }, [])

    return (
        <div className='text-center mt-10'>
            <h1>Get post 2</h1>
            <div>
                {state.loading ? "Loading...." : state?.post?.title}
            </div>
        </div>
    )
}

export default GetPost2

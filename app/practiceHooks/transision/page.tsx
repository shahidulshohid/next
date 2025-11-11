
"use client"
import React, { useState, useTransition } from 'react'

function UseTransition() {

    const [input, setInput] = useState('')
    const [arr, setArr] = useState<string[]>([])
    const [isLoading, startTransition] = useTransition()

    const handleInput = (e: any) => {

        setInput(e.target.value)

        startTransition(() => {
            const list = []
            for (let i = 0; i < 10000; i++) {
                console.log(i)
                list.push(e.target.value)
            }
            setArr(list)
        })
    }

    // console.log(input)
    console.log(arr)

    return (
        <div>
            <h1 className='text-2xl mb-3'>Use Transision</h1>
            <input type="text" value={input} onChange={handleInput} className='py-1 px-2 border' />
            <div>
                {isLoading ? <p> Loading... </p> : arr.map((a: any, index: number) => <p key={a + index}>{a}</p>)}
            </div>
        </div>
    )
}

export default UseTransition

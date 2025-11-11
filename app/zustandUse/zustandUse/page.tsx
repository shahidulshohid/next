"use client"

import { useStore } from '../zustand/page'

function ZustandUse() {
    const {count, dec, inc, reset, getCurrent } = useStore()
  return (
    <div className='text-center text-2xl mt-10'>
      <h1>use zustand</h1>
      <div className='spece-y-3'>
        <button className='bg-amber-100 my-3 px-4 py-2 mx-2' onClick={inc}>Increment</button>
        <h1>{count}</h1>
        <button className='bg-amber-100 my-3 px-4 py-2 mx-2' onClick={dec}>Decrement</button>
        <button className='bg-amber-100 my-3 px-4 py-2 mx-2' onClick={reset}>Reset</button>
        <button className='bg-amber-100 my-3 px-4 py-2 mx-2' onClick={() => console.log(getCurrent())}>Get Currrent</button>
      </div>
    </div>
  )
}

export default ZustandUse

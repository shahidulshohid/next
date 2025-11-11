import React, { useContext } from 'react'
import { counterContext } from '../component/page'

function ComponentB() {
  const countContext = useContext(counterContext)
  console.log(countContext, "=====================")
  return (
    <div>
      <h1 className='text-center mb-5'>Component A</h1>
      <div>
        <button type="button" onClick={()=> countContext.countDispatch("increment")} className='px-4 py-2 rounded-lg bg-green-500'>Increment</button>
        <button type="button" onClick={()=> countContext.countDispatch("decrement")} className='px-4 py-2 rounded-lg bg-red-500'>Decrement</button>
      </div>

    </div>
  )
}

export default ComponentB

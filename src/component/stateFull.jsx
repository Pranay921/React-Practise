import React, { useEffect, useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)

  const handler = () => {
    setCount(count + 1)
  }
  const reduceHandler =()=>{
    setCount(count-1)
  }
  const resetHandler = ()=>{
    setCount(0);
  }
  useEffect(()=>{console.log("i am mounted")},[count])//callback //dependencies
  return (
    <>
      <h1>{count}</h1>
      <button onClick={handler} className="bg-yellow-500 px-4 py-2 rounded hover:bg-yellow-600 transition-all duration-300">
        btn
      </button>
      <button onClick={reduceHandler}>
            btn2
      </button>
      <button onClick={resetHandler}>btn3</button>
    </>
  )
}

export default Counter

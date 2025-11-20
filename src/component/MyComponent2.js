import React, { useState } from 'react'

export default function MyComponent2() {
    //1 state
    // hook variables
    const [salary, setSalary] = useState(40000)


    //2.function
    let incr =()=>{
        setSalary(salary + 10000)
    }

    let dicr = ()=>{
        setSalary(salary - 10000)
    }


    //3.return statement
  return (
    <div>
        <button onClick={()=>{incr();}}>make my increment</button>
        <button onClick={()=>{dicr();}}>make my dicrement</button>
        <h1>your are salary{salary}</h1>
    </div>
  )
}

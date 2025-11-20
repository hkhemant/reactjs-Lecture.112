import { useState } from "react";



function MyComponent(){ //awaly use pasecalcale name

  //.state/varibale
  //y=20
  // use hook varibales
  const [x, setX] = useState(20)

  //2.function/component
  
  //return
  return <h1>The value of y is {x}</h1>

}

// I have to export this component so that i can use in another file
export default MyComponent;
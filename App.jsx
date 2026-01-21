import Home from "./Components/Home"
import { useState } from "react"
import Quiz from "./Components/Quiz"

export default function App(){

  
  const [initialDis,setInitialDis]=useState(<Home toggle={start}/>)
  function start (){
    setInitialDis(<Quiz />);
  }
  return(
    <>
    {initialDis}
    </>
  )
}
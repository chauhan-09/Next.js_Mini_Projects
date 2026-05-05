"use client";
import { useState } from 'react';

export default function Home() {

  const [count,setcount] = useState(0);

  function Increment() {
    if(count >= 10) alert("limit reached!");
    else setcount((count+1));
  }

  function Decrement() {
    if(count <= 0) {
      alert("value can't be negative");
      setcount(0);
    }
    else setcount(count-1);
  }

  function Reset() {
    setcount(0);
  }

  return (
    <div>
      <h1 style = {{color : "red"}}>{count}</h1>
      <button onClick = {Increment} style = {{}}>Increment</button>
      <button onClick = {Decrement}>Decrement</button>
      <button onClick = {Reset}>Reset</button>
    </div>
  );
}

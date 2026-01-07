import React, { useState } from 'react'

const Counter = () => {
    const [count,setCount] = useState(0);

    const [isDark,setIsDark] = useState(false);

    const toggleTheme = () => {
        setIsDark(!isDark) 
    }

    const increment = () => {
        setCount(count+1);
    }

    const decrement = () => {
        count>0 ? setCount(count-1) : setCount(0)
    }

    const navStyle = {
        backgroundColor:isDark ? "#fff" : "#000",
        color: !isDark ? "#fff" : "#000",
    }
    
    const divStyle = {
        backgroundColor:isDark ? "#fff" : "#333",
        color: !isDark ? "#fff" : "#333",
        minHeight: "100vh",

    }

  return (
    <div style={divStyle}>
        <nav style={navStyle}>
            <button onClick={toggleTheme}>{isDark ? "Light" : "Dark"}</button>
        </nav>
        <button onClick={decrement}>Decrement</button>
        <h3>{count}</h3>
        <button onClick={increment}>Increment</button>
    </div>
  )
}

export default Counter
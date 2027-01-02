import React from 'react'

const Navbar = (props) => {
  return (
    <div>
        <h2>{props.theme}</h2>
        <button onClick={()=> {
          props.setTheme('')
        }}>Change Theme</button>
      
    </div>
  )
}

export default Navbar

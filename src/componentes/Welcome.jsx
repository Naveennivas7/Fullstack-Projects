import React from 'react'
// import './Welcome.css'

const Welcome = ({ name, age="not mentioned" }) => {
  return (
    <div className="Welcome">Welcome to React: {name} Age: {age}</div>
   
  )
}

export default Welcome
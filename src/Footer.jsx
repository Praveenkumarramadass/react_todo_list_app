import React from 'react'

const Footer = ({length}) => {
  return (
    <footer>
      <h2 className='footer'>
        {length} List {length===1 ? "item" : "items"}
      </h2>
    </footer>
  )
}

export default Footer
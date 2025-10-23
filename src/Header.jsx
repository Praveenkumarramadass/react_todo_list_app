import React from 'react'

const Header = ({title}) => {
  return (
    <header className='Header'>
      <h1 className='header'>{title}</h1>
    </header>
    
  )
}
Header.defaultProps = {
  title: "To Do List"
}

export default Header
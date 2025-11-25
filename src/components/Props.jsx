import React from 'react'
import Firstchild from './Firstchild';

const Props = () => {

    const dnum=49;
  return (
 
    <div>
      <h1>the data is{dnum}</h1>
      <Firstchild sendto={dnum}/>
    </div>

    
    
  )
}

export default Props

import React from 'react'
import './Bleft.css'
import BleftMenu from './BleftMenu' 
import ShortCut from './ShortCut'
import { useStateValue } from '../StateProvider';

function Bleft() {
  const [{user},dispatch] = useStateValue();
  return (
    <div className='bleft'>
        <BleftMenu/>
        <ShortCut/>
    </div>
  )
}

export default Bleft
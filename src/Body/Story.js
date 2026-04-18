import React from 'react'
import './Story.css'
import {Avatar} from '@mui/material';
function Story({image, profilePic, name}) {
  return (
    <div className="story" style={{ backgroundImage: `url(${image})` }}>
      <Avatar src={profilePic} />
      <h3>{name}</h3>
    </div>
  )
}

export default Story
import React, { useCallback, useRef, useState } from 'react'
import Webcam from 'react-webcam'

const Worldpress = () => {
    const [imgSrc,setImgSrc]=useState(null);
    const abc=useRef(null);
    const Capture=useCallback(()=>{
        const xyz=abc.current.getScreenshot();
        setImgSrc(xyz)
    },[abc])
    const Retake=()=>{
        setImgSrc(null)
    }
  return (
    <div>
        <h1 className='Webcam'> WebCam</h1>
        <img src={imgSrc} />
      <button type='button' className='btn btn-sucess'>Capture</button>
      <Webcam ref={abc}/>
      <h2>The MoonSoon Barish </h2>
        <button type='button' className='btn btn-sucess'></button>
    </div>
  )
}


export default Worldpress

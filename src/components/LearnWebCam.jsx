import { useCallback, useRef, useState } from 'react';
import Webcam from 'react-webcam';
import LearnWeb from 'react-webcam'

const LearnWebCam = () => {
  const [imgSrc,setImgSrc]=useState(null);
  const abc=useRef(null);
  const Capture=useCallback(()=>{
    const xyz=abc.current.getScreenshot();
    setImgSrc(xyz);
  },[abc])
  const ReTake=()=>{
    setImgSrc(null)
  }
  return (
<div className='body'>
  <h1 className='web'>WebCam</h1>
  <img src={imgSrc}/>
    <button type='button' class="btn btn-success" onClick={Capture} >Capture</button>
<Webcam ref={abc}/>
     <button type='button' class="btn btn-warning" onClick={ReTake}>Retake</button>
</div>
  )
}

export default LearnWebCam;

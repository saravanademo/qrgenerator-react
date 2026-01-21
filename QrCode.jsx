import { useState } from 'react'
import './Qrcode.css'

export default function Qrcode()
{
    const [img,setimg]= useState("")
    const[loading,setloading]=useState(false)
    const [qrdata,setqrdata]=useState("saravanan ");
    const[qrsize,setqrsize]=useState("150");


   async function generateQr(){
    setloading(true)
    try{
        
const url=`https://api.qrserver.com/v1/create-qr-code/?size=${qrsize}x${qrsize}&data=${encodeURIComponent(qrdata)}`
setimg(url)


    }catch(error){
        
        console.log("error",error)

    }
  
   
    
    }


    function downloadqr(){

        fetch(img)
        .then((response)=>response.blob()).then((blob)=>{
            const link=document.createElement("a");
            link.href=URL.createObjectURL(blob)
            link.download="qrcode.png";
            document.body.appendChild(link)
            link.click();
            document.body.removeChild(link);
        }).catch((error)=>
        {
            console.log("error",error)
        })
    }
    
    return(
        
       <div className='app-container'>
        <h1>Qr Code Generator</h1>
        {loading && <p>Please Wait....</p>}
        {img && <img src={img}  width="200px" className='qr-code-image' onLoad={()=>setloading(false)} />}
        <div>
            <label htmlFor="datainput"  className='input-label'> Data For Qr Code</label>
            <input type="text" id="datainput"  value={qrdata} onChange={(e)=>{setqrdata(e.target.value)}} placeholder='Enter Data For Qr Code'/>

                     <label htmlFor="sizeinput" className='input-label'> imgae size (e.g., 150)</label>
            <input type="text" id="sizeinput" value={qrsize} onChange={(e)=>{setqrsize(e.target.value)}} placeholder='Enter Image Size' />
       <button className='generate-button' disabled={loading} onClick={generateQr}>Generate Qr Code</button>
       <button className='download-button' onClick={downloadqr}>Download Qr Code</button>
        </div>
        <p  className='footer'>Designed By : Saravanan.B</p>
       </div>
    )
}
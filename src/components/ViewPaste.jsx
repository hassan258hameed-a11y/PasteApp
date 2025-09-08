import React from 'react'
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";  
import { useParams, useSearchParams } from "react-router-dom"; 
import "./Home.css";  
import { addToPastes, updateToPastes } from "../redux/pasteSlice";

const ViewPaste = () => {
  const {id}=useParams();
  const allPastes=useSelector((state)=> state.paste.pastes);
  const paste= allPastes.filter((p) => p._id=== id)[0];
  console.log(paste)

  return (
    <div className="home-container">
      <input
        type="text"
        placeholder="enter title here"
        value={paste.title}
        disabled
        onChange={(e) => setTitle(e.target.value)}
      />
      
      <textarea 
        value={paste.content}
        disabled
        placeholder="enter content"
        onChange={(e) => setValue(e.target.value)}
        rows={20}
      />
    </div>
  )
}

export default ViewPaste

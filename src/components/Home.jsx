import React, { useState , useEffect} from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";  
import { useSearchParams } from "react-router-dom"; 
import "./Home.css";  
import { addToPastes, updateToPastes } from "../redux/pasteSlice";


const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams] = useSearchParams();

  const pasteId = searchParams.get("pasteId");
  const dispatch= useDispatch();
  const allPastes= useSelector ((state)=> state.paste.pastes);

  useEffect(() => {
    if(pasteId) {
      const paste= allPastes.find((p) => p._id=== pasteId);
      setTitle(paste.title)
      setValue(paste.content)

    }
    
  }, [pasteId])
  

  function createPaste () {
    const paste ={
      title: title,
      content: value,
      _id: pasteId || 
      Date.now().toString(36),
      createdAt: new Date().toISOString(),

    }
    if (pasteId) {
  dispatch(updateToPastes(paste));
} else {
  dispatch(addToPastes(paste));
}

  setTitle("");
  setValue("");
  // setsearchParams({});
}

  return (
    <div className="home-container">
      <input
        type="text"
        placeholder="enter title here"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button onClick={createPaste}>
        {pasteId ? "Update My Paste" : "Create My Paste"}
      </button>
      <br /><br />
      <textarea 
        value={value}
        placeholder="enter content"
        onChange={(e) => setValue(e.target.value)}
        rows={20}
      />
    </div>
  );
};

export default Home;

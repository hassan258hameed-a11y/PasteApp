import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromsPastes } from "../redux/pasteSlice";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

const Pastes = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const [searchTerm, setSearchTerm] = useState("");

  const dispatch = useDispatch();

  const filterData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
  function handleDelete(pasteId) {
    dispatch(removeFromsPastes(pasteId));
  }
  function handleShare(pasteId) {
    const shareLink = `${window.location.origin}/paste/${pasteId}`;
    navigator.clipboard.writeText(shareLink);
    toast.success("Share link copied to clipboard!");
  }

  return (
    <div>
      <input
        className="mt-5 min-w-[600px]"
        type="search"
        value={searchTerm}
        placeholder="enter to search"
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div>
        {filterData.length > 0 &&
          filterData.map((paste) => {
            return (
              <div className="border">
                <div>{paste.title}</div>
                <div>{paste.content}</div>
                <div
                  className="flex
           flexrow
           gap 4
           place-content-evenly"
                >
                  <button>
                  <a href={`/?pasteId=${paste?._id}`}>
                  Edit
                  </a>
                  </button>
                  <button>
                    <a href={`/pastes/${paste?._id}`}>View</a>
                  </button>

                  <button onClick={() => handleDelete(paste?._id)}>
                    Delete
                  </button>

                  <button onClick={() => handleShare(paste._id)}>Share</button>

                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(paste?.content);
                      toast.success("copy to clipboard");
                    }}
                  >
                    Copy
                  </button>
                </div>
                <div>{paste.createdAt}</div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default Pastes;

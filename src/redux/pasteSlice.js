import { createSlice } from '@reduxjs/toolkit'
import toast from 'react-hot-toast';

const initialState = {
  pastes: localStorage.getItem("pastes")
  ? JSON.parse(localStorage.getItem("pastes"))
  : []
}

export const pasteSlice = createSlice({
  name: 'paste',
  initialState,
  reducers: {
    addToPastes: (state,action) => {
      const paste= action.payload;
      state.pastes.push(paste);
      localStorage.setItem("pastes", JSON.stringify(state.pastes));
      toast.success("Paste created successfully");
      

    },
    updateToPastes: (state, action) => {
  const updatedPaste = action.payload;
  
  state.pastes = state.pastes.map(paste =>
    paste._id === updatedPaste._id ? updatedPaste : paste
  );
  localStorage.setItem("pastes", JSON.stringify(state.pastes));
  toast.success("Paste updated successfully");
},

removeFromsPastes: (state, action) => {
  const id = action.payload;
  state.pastes = state.pastes.filter(paste => paste._id !== id);
  localStorage.setItem("pastes", JSON.stringify(state.pastes));
  toast.success("Paste removed successfully");
},

resetAllPastes: (state, action) => {
  state.pastes = [];
  localStorage.setItem("pastes", JSON.stringify(state.pastes));
  toast.success("All pastes cleared");
},
  },
})


export const { addToPastes, updateToPastes, removeFromsPastes, resetAllPastes } = pasteSlice.actions

export default pasteSlice.reducer
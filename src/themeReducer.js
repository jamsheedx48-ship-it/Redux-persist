import { createSlice } from "@reduxjs/toolkit";

const themeSlice=createSlice({
name:"edit",
initialState:{
    mode:"light"
},
reducers:{
    toggle(state){
      state.mode=state.mode=="light"? "dark": "light"
    }
}
})
export const {toggle}=themeSlice.actions;
export default themeSlice.reducer;
import { createSlice } from "@reduxjs/toolkit";

const sideBarSlice = createSlice({
    name:"SideBar",
    initialState:{
        isShow:false,
    },
    reducers:{
        setIsShow : (state,action) =>{
            state.isShow = !state.isShow;
        }
    }
});

export const {setIsShow} = sideBarSlice.actions;
export default sideBarSlice.reducer;
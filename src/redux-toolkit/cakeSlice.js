import { createSlice } from "@reduxjs/toolkit";

const cakeSlice = createSlice({
    name:"cakeSlice",
    initialState:{
        numberOfCakes:10
    },
    reducers:{
        buyCakes:(state) => {
          state.numberOfCakes = state.numberOfCakes - 1
        },

        restockCake:(state) => {
            state.numberOfCakes = state.numberOfCakes + 10
        },

        restockCakeByQty:(state,{payload}) => {
            state.numberOfCakes = state.numberOfCakes + payload
        }

    }
})

export const {buyCakes,restockCake,restockCakeByQty} = cakeSlice.actions;
export default cakeSlice.reducer;
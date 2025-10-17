import { ORDER_ICE_CREAM } from "../actionType";

const initialState = {
    numIceCream : 10
}

export const iceCreamReducer =(state = initialState,action) =>{
    switch(action.type){
        case ORDER_ICE_CREAM:
            return {...state, numIceCream:state.numIceCream - 1};
        default:
            return state;    
    }
}
import { combineReducers, createStore } from "redux";
import { iceCreamReducer } from "./reducers/iceCreamReducer";
import cakeReducer from "./reducers/cakeReducer";

const reducers = combineReducers({cake:cakeReducer,iceCream:iceCreamReducer})

const store = createStore(reducers);

export default store;
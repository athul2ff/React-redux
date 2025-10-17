import { ORDER_CAKE, ORDER_ICE_CREAM } from "./actionType"

export const orderCake = () => {
    return {
        type:ORDER_CAKE
    }
}

export const orderIceCream = () => {
    return {
        type:ORDER_ICE_CREAM
    }
}

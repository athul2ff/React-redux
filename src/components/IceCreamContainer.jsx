import React from "react";
import { orderIceCream } from "../redux/action";
import { connect } from "react-redux";

const IceCreamContainer = ({numOfIceCream,orderIceCream}) =>{

    return(
    <div>
        <h2>Number of Ice creams : {numOfIceCream}</h2>
        <button onClick={orderIceCream}>Order Cake</button>
    </div>
    )
}

const mapStateToProps = (state) => {
    return { numOfIceCream:state.iceCream.numIceCream};
}

const mapDispatchToProps = (dispatch) => {
   return {orderIceCream: () => dispatch(orderIceCream())}
}

export default connect(mapStateToProps,mapDispatchToProps) (IceCreamContainer);
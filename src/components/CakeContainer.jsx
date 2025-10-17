import React from "react";
import { orderCake } from "../redux/action";
import { connect } from "react-redux";


const CakeContainer = ({numOfCakes,orderCake}) => {
  return(
    <div>
        <h2>Number of cakes : {numOfCakes}</h2>
        <button onClick={orderCake}>Order Cake</button>
    </div>
  )
}

const mapStateToProps = (state) => {
    return {
        numOfCakes:state.cake.numCake
    }
}

const mapDispatchToProps = (dispatch) => {
  return {
    orderCake:() => dispatch(orderCake())
  }
}

export default connect(mapStateToProps,mapDispatchToProps)(CakeContainer);
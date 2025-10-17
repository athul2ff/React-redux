import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { restockCake,restockCakeByQty } from '../redux-toolkit/cakeSlice';

function RestockCake() {

    const dispatch = useDispatch();
    const cake = useSelector((state)=>state.cake.numberOfCakes);



  return (
    <div>
        <h2>Number of Cakes : {cake}</h2>
        <button onClick={()=>dispatch(restockCake())}>Re-Stock Cake</button>
        <button onClick={()=>dispatch(restockCakeByQty(3))}>Re-Stock Cake By 3</button>

    </div>
  )
}

export default RestockCake
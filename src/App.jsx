import { useState } from 'react'
import './App.css'
import CakeContainer from './components/CakeContainer'
import { Provider } from 'react-redux'
import store from './redux-toolkit/store'
import IceCreamContainer from './components/IceCreamContainer'
import RestockCake from './components/RestockCake'


function App() {

  return (
    <>
      <Provider store={store}>
        {/* <CakeContainer /> */}
        {/* <IceCreamContainer/> */}
        <RestockCake/>
      </Provider>
    </>
  )
}

export default App

import { useState } from 'react'

import Footer from './Footer.jsx'
import Header from './Header.jsx'
import Food from './Food.jsx'
////we can only return one parent element in a function
   //so we return them inside fragment <></>
function App() {
  return (
    <>
    <Header/>
    <Footer/>
    <Food/>
    <Food/>
    </>
  );
}

export default App

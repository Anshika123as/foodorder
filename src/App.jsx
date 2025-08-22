// import "./App.css";
// import {BrowserRouter as Router,Routes,Route} from "react-router-dom";
// import { Link } from "react-scroll";
// import {Toaster} from "react-hot-toast"; 
// import Home from './Pages/Home';
// import Success from './Pages/Success';
// import NotFound from './Pages/NotFound';
// import React from 'react'

//  const App = () => {
//   return (
//     <Router>
// <Routes>
// <Route path="/" element={<Home/>}/>
// <Route path="/success" element={<Success/>}/>
// <Route path="*" element={<NotFound/>}/>
// </Routes>
 
//     </Router>
//   )
// }
// export default App;

// import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import { HashRouter,Routes,Route} from "react-router-dom";

import { Toaster } from 'react-hot-toast';
import Home from './Pages/Home';
import NotFound from './Pages/NotFound';
import Success from './Pages/Success';
import './App.css'
const App = () => {
  return (
    <>
    <HashRouter basename="/foodorder">
  {/* routes */}

      
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/success' element={<Success/>}/>
          <Route path='*' element={<NotFound/>}/>
        </Routes>
        <Toaster/>
      
      </HashRouter>
      
    </>
  );
}

export default App
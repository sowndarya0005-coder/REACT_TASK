import React from 'react'
import { Routes, Route } from 'react-router-dom'
// import User from './components/User.jsx'
import Home from "./pages/Home"
import About from "./pages/About"

 import Contact from "./pages/Contact"
// import Services from "./pages/Services.jsx"
import State from "./Hooks/State"

import Effect from './Hooks/Effect'
const App = () => {
  return (
      <>
    {/* <User name ="Subalakshmi R" department="ECE" skills={['HTML','CSS','JAVASCRIPT','JAVA']}/> */}
    <Routes>

      {/* <Route path= "/" Component={Home}/>
      <Route path ="/about" Component={About}/>
      <Route path="/contact" Component={Contact}/>
      <Route path="/state" Component={State}/>
      <Route path="/effect" Component={Effect}/>      */}
            
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/state" element={<State />} />

    </Routes>
      </>
  )
}

export default App






// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;

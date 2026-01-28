import Profile from './component/Profile'
import Navbar from './component/Navbar'
import State from './hooks/State'
import Parent from './component/Parent'
import Form from './hooks/Form'
import Home from './page/Home1'
import About from './page/About1'
import Contact from './page/Contact1'
import Service from './page/Service'
import { Routes, Route } from 'react-router-dom'
import ProductDetails from './page/ProductDetails'
import Product from './page/Product'
import Reducer from './hooks/Reducer'
import { createContext } from 'react'

export const userContext=createContext()


const App = () => {
  return (   //inside return only one parent tag should be given...inside that parent tag we can create multiple child tag..
    // <> 'fragment tag'. After printing APP inside div tag..then it will move to Profile component and run that code

    <>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/about" element={<About/>} />
      <Route path="/contact" element={<Contact/>} />
      
      <Route path="/service" element={<Service/>} />
      <Route path="/product" element={<Product/>} />
      <Route path="/state" element={<State/>} />
      <Route path="/form" element={<Form/>} />
      <Route path="/reducer" element={<Reducer/>} />
      <Route path="/product/:id" element={<ProductDetails/>} />
    </Routes>

    {/* <Parent/> 
    <State/>
    <Product/>
    <Profile name="Sowndarya" age={20} skills={["HTML","CSS","JS","JAVA","FIGMA"]}/> */}
    </>
  )
}

export default App







// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App

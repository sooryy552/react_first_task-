import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom'
import './App.css'
import Layout from './Components/Layouts/Layout'
import About from './Components/About/About'
import Portfolio from './Components/Portfolio/Portfolio'
import Contact from './Components/Contact/Contact'
import Start from './Components/Start/Start'
function App() {
let x = createBrowserRouter([
  {path:'',element:<Layout/> , children:[
    {index:true, element:<Start/>},
    {path:'Start', element:<Start/>},
    {path:'About' , element:<About/>},
    {path:'Portfolio' , element:<Portfolio/>},
    {path:'Contact' , element:<Contact/>}
  ]}
])
  return (
    <>
    <RouterProvider router={x}></RouterProvider>
    </>
  )
}
export default App

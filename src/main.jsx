import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter,createRoutesFromElements,Route,RouterProvider } from 'react-router-dom'
import Layout from './Layout.jsx'
import Home from './components/home/Home.jsx'
import About from './components/about/About.jsx'
import Food from './components/food/Food.jsx'
import ContactUs from './components/contactUs/ContactUs.jsx'

const router =createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Layout/>}>
      <Route index element={<Home/>}/>
      <Route path='food' element={<Food/>}/>
      <Route path='about' element={<About/>}/>
      <Route path='contactUs' element={<ContactUs/>}/>
    </Route>
  )
)
// const router=createBrowserRouter([
//   {
//     path:'/',
//     element:<Layout/>,
//     children:[
//       {
//       path:"",
//       element:<Home/>,
//       },
//       {
//         path:"food",
//         element:<Food/>
//       },
//       {
//         path:"about",
//         element:<About/>
//       },
//       {
//         path:'contactUs',
//         element:<ContactUs/>
//       }

//     ]
//   }
// ])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)

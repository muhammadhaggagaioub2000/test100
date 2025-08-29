import axios from 'axios'
import { createBrowserRouter , createHashRouter , Link, RouterProvider } from 'react-router-dom'
import Home from './Pages/Home/Home'
import Profile from './Pages/Profile/Profile'
import Login from './Pages/Login/Login'
import Register from './Pages/Register/Register'
import NotFound from './Pages/NotFound/NotFound'
import Layout from './Components/Layout/Layout'
export default function App() {
  let x = createBrowserRouter([
    {
      path:"", 
      element : <Layout/>,
      children:[
        {index:true, element :<Home/>},
        {path:"profile", element : <Profile/>},
        {path:"login", element : <Login/>},
        {path:"register", element : <Register/>},
        {path:"*", element : <NotFound/>},
      ]
    }
  ])
return (
    <RouterProvider router={x}></RouterProvider>
  )
}

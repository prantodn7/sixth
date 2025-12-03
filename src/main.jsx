import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider } from 'react-router-dom'
import { router } from './Component/Router.jsx'
import AuthProvaider from './Component/Farebase/AuthProvaider.jsx'
import Doccontext from './Component/Doccontext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <Doccontext>
    <AuthProvaider>
     <RouterProvider router={router}></RouterProvider>
   </AuthProvaider>
   </Doccontext>
  </StrictMode>,
)

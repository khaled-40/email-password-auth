import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './layout/Root/Root.jsx';
import Home from './layout/Home/Home.jsx';
import LogIn from './layout/LogIn/LogIn.jsx';
import LogIn2 from './layout/LogIn2/LogIn2.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      {
        index:true,
        Component: Home
      },
      {
        path: 'login',
        Component: LogIn,
      },
      {
        path: 'login2',
        Component: LogIn2
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)

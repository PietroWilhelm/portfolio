import { createBrowserRouter } from 'react-router-dom'
import App from '../App'
import {  ErrorPage } from '../screens/Error/ErrorPage'
import { NotFound } from '../screens/NotFound/NotFound'
import { Projetos } from '../screens/Projetos/Projetos'
import  {Home}  from '../screens/Home/Home'
import { Sobre } from '../screens/Sobre/Sobre'


export const router = createBrowserRouter([
  {
  path: '/',
  element: <App />,
  errorElement: <ErrorPage />,
  children: [
    { index: true, element: <Home /> },
    { path: 'sobre', element: <Sobre /> },
    { path: 'projetos', element: <Projetos /> },
    { path: '*', element: <NotFound /> },
  ],
},
])
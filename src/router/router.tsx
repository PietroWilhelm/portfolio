import { createBrowserRouter } from 'react-router-dom'
import App from '../App'
import {  ErrorPage } from '../screens/Error/ErrorPage'
import { NotFound } from '../screens/notfound/NotFound'
import { Projetos } from '../screens/projetos/Projetos'
import { Home } from '../screens/home/Home'
import { Sobre } from '../screens/sobre/Sobre'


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
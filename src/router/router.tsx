import { createBrowserRouter } from 'react-router-dom'
import App from '../App'
import { Error as ErrorPage } from '../screens/Error/Error'
import { Projetos } from '../screens/projetos/Projetos'
import { Home } from '../screens/home/Home'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
      { path: 'projetos', element: <Projetos /> },
    ],
  },
])
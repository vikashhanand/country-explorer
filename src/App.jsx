import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { AppLayout } from './assets/components/layout/AppLayout'
import { Home } from './assets/pages/Home'
import { About } from './assets/pages/About'
import { Contact } from './assets/pages/Contact'
import { Country } from './assets/pages/Country'
import { ErrorPage } from './assets/pages/ErrorPage'
import { CountryDetails } from './assets/components/layout/CountryDetails'


function App() {
const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        
    path: '/',
    element: <Home />,
  },
  {
    path: '/about',
    element: <About />,
  },
  {
    path: '/contact',
    element: <Contact />,
  },
  {
    path: '/country',
    element: <Country />,
  },
  {
    path: '/country/:id',
    element: <CountryDetails />,
  },
    ],
  },
]);

  return (
    <div className="min-h-screen bg-black text-white ">
      <RouterProvider router={router}  />
      <h1></h1>
    </div>
  )
}

export default App
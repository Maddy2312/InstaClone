import React from 'react'
import { RouterProvider } from 'react-router-dom'
import { routes } from './app.routes.jsx'
import Nav from './features/app/components/Nav.jsx'

const App = () => {
  return (
    <div className="w-full h-screen bg-black text-white overflow-hidden">
        <RouterProvider router={routes} />
    </div>
  )
}

export default App
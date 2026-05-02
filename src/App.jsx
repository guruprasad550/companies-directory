import { RouterProvider } from 'react-router-dom'
import appRoutes from './appRoutes'
import './App.css'

function App() {
  return (
    <RouterProvider router={appRoutes} />
  )
}

export default App

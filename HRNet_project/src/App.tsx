import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home' // Home page
import EmployeeList from './pages/EmployeesList'

export default function App() {
  return (
    <BrowserRouter>
      <header>
        <nav>
          <Link to="/">Create An Employee</Link>
          <Link to="/employee-list">Employee List</Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/employee-list" element={<EmployeeList />} />
          <Route path="*" element={<h1>404</h1>} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

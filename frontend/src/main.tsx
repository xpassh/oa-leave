import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Login from './pages/Login'
import LeaveList from './pages/LeaveList'
import LeaveForm from './pages/LeaveForm'
import LeaveDetail from './pages/LeaveDetail'
import 'antd/dist/reset.css'

function App(){
  return (
    <BrowserRouter>
      <div style={{ padding: 20 }}>
        <nav>
          <Link to="/">Leaves</Link> | <Link to="/new">Request Leave</Link> | <Link to="/login">Login</Link>
        </nav>
        <Routes>
          <Route path="/" element={<LeaveList/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/new" element={<LeaveForm/>} />
          <Route path="/leaves/:id" element={<LeaveDetail/>} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')!).render(<App />)

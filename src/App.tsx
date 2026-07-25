import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { PlayPage } from './pages/PlayPage'
import { TopPage } from './pages/TopPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<TopPage />} />
        <Route path="/play/:machineId" element={<PlayPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

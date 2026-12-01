import { Navigate, Route, Routes } from 'react-router'
import { HomePage } from './features/public/pages/HomePage'
import { ProjectsPage } from './features/public/pages/ProjectsPage'
import { ServiceOrderProjectPage } from './features/public/pages/ServiceOrderProjectPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/projetos/" element={<ProjectsPage />} />
      <Route
        path="/projetos/sistema-os"
        element={<ServiceOrderProjectPage />}
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App

import { Routes, Route } from 'react-router-dom'
import { TrackingProvider } from "./components/TrackingProvider"
import { Layout } from "./components/Layout"
import { Home } from "./pages/Home"
import { Bachelor } from "./pages/Bachelor"
import { StudyProgramPage } from "./pages/StudyProgram"
import { Application } from "./pages/Application"
import { ContactPage } from "./pages/Contact"
import { Master } from "./pages/Master"
import { Uschi } from "./pages/Uschi"
import { Quiz } from "./pages/Quiz"
import { Events } from "./pages/Events"
import { Guide } from "./pages/Guide"
import { Dashboard } from "./pages/Dashboard"

export default function App() {
  return (
    <TrackingProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/bachelor" element={<Bachelor />} />
          <Route path="/studienverlauf" element={<StudyProgramPage />} />
          <Route path="/studienweg" element={<Dashboard />} />
          <Route path="/bewerbung" element={<Application />} />
          <Route path="/kontakt" element={<ContactPage />} />
          <Route path="/master" element={<Master />} />
          <Route path="/uschi" element={<Uschi />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/events" element={<Events />} />
          <Route path="/guide" element={<Guide />} />
        </Route>
      </Routes>
    </TrackingProvider>
  )
}

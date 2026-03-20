import { useState } from 'react'
import Home from './pages/Home'
import Practice from './pages/Practice'
import Course from './pages/Course'
import Tools from './pages/Tools'
import BottomNav from './components/Navigation/BottomNav'

type Page = 'home' | 'practice' | 'course' | 'tools'

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home')

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />
      case 'practice':
        return <Practice />
      case 'course':
        return <Course />
      case 'tools':
        return <Tools />
    }
  }

  return (
    <div className="min-h-screen min-h-[100dvh] flex flex-col pb-16">
      <main className="flex-1 overflow-auto">
        {renderPage()}
      </main>
      <BottomNav currentPage={currentPage} onNavigate={setCurrentPage} />
    </div>
  )
}

export default App
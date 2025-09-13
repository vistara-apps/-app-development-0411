import React, { useState } from 'react'
import AppShell from './components/AppShell'
import Dashboard from './components/Dashboard'
import ConceptsSection from './components/ConceptsSection'
import SecuritySection from './components/SecuritySection'
import TradingSection from './components/TradingSection'
import ProjectsSection from './components/ProjectsSection'

function App() {
  const [activeSection, setActiveSection] = useState('dashboard')
  const [isPremium, setIsPremium] = useState(false)
  const [userProgress, setUserProgress] = useState({
    completedConcepts: [],
    securitySteps: [],
    completedTrades: []
  })

  const updateProgress = (type, id) => {
    setUserProgress(prev => ({
      ...prev,
      [type]: [...prev[type], id]
    }))
  }

  const renderSection = () => {
    switch (activeSection) {
      case 'concepts':
        return <ConceptsSection userProgress={userProgress} updateProgress={updateProgress} isPremium={isPremium} />
      case 'security':
        return <SecuritySection userProgress={userProgress} updateProgress={updateProgress} />
      case 'trading':
        return <TradingSection userProgress={userProgress} updateProgress={updateProgress} isPremium={isPremium} />
      case 'projects':
        return <ProjectsSection isPremium={isPremium} />
      default:
        return <Dashboard userProgress={userProgress} isPremium={isPremium} setActiveSection={setActiveSection} />
    }
  }

  return (
    <AppShell 
      activeSection={activeSection} 
      setActiveSection={setActiveSection}
      isPremium={isPremium}
      setIsPremium={setIsPremium}
    >
      {renderSection()}
    </AppShell>
  )
}

export default App
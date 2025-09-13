import React from 'react'
import { Shield, BookOpen, TrendingUp, Star, Home, Crown } from 'lucide-react'

const AppShell = ({ children, activeSection, setActiveSection, isPremium, setIsPremium }) => {
  const navigation = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'concepts', label: 'Learn', icon: BookOpen },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'trading', label: 'Trading', icon: TrendingUp },
    { id: 'projects', label: 'Projects', icon: Star },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-surface/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-text">CryptoWise</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              {!isPremium && (
                <button 
                  onClick={() => setIsPremium(true)}
                  className="btn-accent flex items-center space-x-2"
                >
                  <Crown className="w-4 h-4" />
                  <span>Upgrade</span>
                </button>
              )}
              {isPremium && (
                <div className="flex items-center space-x-2 text-accent">
                  <Crown className="w-4 h-4" />
                  <span className="text-sm font-medium">Premium</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Mobile Navigation */}
        <nav className="sm:hidden fixed bottom-0 left-0 right-0 bg-surface border-t border-border z-40">
          <div className="flex justify-around py-2">
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`flex flex-col items-center p-2 ${
                    activeSection === item.id ? 'text-primary' : 'text-muted'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs mt-1">{item.label}</span>
                </button>
              )
            })}
          </div>
        </nav>

        {/* Desktop Sidebar */}
        <aside className="hidden sm:flex w-64 bg-surface border-r border-border min-h-screen">
          <nav className="w-full p-6">
            <ul className="space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => setActiveSection(item.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                        activeSection === item.id
                          ? 'bg-primary/10 text-primary border border-primary/20'
                          : 'text-muted hover:text-text hover:bg-card'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{item.label}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 pb-20 sm:pb-0">
          {children}
        </main>
      </div>
    </div>
  )
}

export default AppShell
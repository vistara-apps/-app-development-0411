import React from 'react'
import { BookOpen, Shield, TrendingUp, Star, ArrowRight, Crown } from 'lucide-react'
import Card from './Card'
import ProgressBar from './ProgressBar'

const Dashboard = ({ userProgress, isPremium, setActiveSection }) => {
  const stats = [
    {
      label: 'Concepts Learned',
      value: userProgress.completedConcepts.length,
      total: 12,
      color: 'text-blue-400'
    },
    {
      label: 'Security Steps',
      value: userProgress.securitySteps.length,
      total: 8,
      color: 'text-green-400'
    },
    {
      label: 'Trades Completed',
      value: userProgress.completedTrades.length,
      total: 5,
      color: 'text-purple-400'
    }
  ]

  const quickActions = [
    {
      id: 'concepts',
      title: 'Learn Crypto Basics',
      description: 'Quick 2-minute lessons',
      icon: BookOpen,
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'security',
      title: 'Secure Your Assets',
      description: 'Essential security checklist',
      icon: Shield,
      color: 'from-green-500 to-green-600'
    },
    {
      id: 'trading',
      title: 'Start Trading',
      description: 'Step-by-step guides',
      icon: TrendingUp,
      color: 'from-purple-500 to-purple-600'
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      {/* Welcome Section */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl sm:text-4xl font-bold text-text">
          Navigate Crypto with Confidence
        </h1>
        <p className="text-lg text-muted max-w-2xl mx-auto">
          Learn, secure, and trade cryptocurrency with beginner-friendly guides and expert insights.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="text-center">
            <div className={`text-2xl font-bold ${stat.color}`}>
              {stat.value}/{stat.total}
            </div>
            <div className="text-sm text-muted mt-1">{stat.label}</div>
            <ProgressBar 
              progress={(stat.value / stat.total) * 100} 
              className="mt-3"
            />
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-text">Get Started</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon
            return (
              <Card 
                key={action.id}
                className="cursor-pointer hover:border-primary/50 transition-all duration-200 group"
                onClick={() => setActiveSection(action.id)}
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${action.color} flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-text mb-2">{action.title}</h3>
                <p className="text-muted text-sm mb-4">{action.description}</p>
                <div className="flex items-center text-primary group-hover:text-primary/80">
                  <span className="text-sm font-medium">Get Started</span>
                  <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Premium Upgrade CTA */}
      {!isPremium && (
        <Card className="bg-gradient-to-r from-accent/10 to-primary/10 border-accent/20">
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
            <div className="text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start space-x-2 mb-2">
                <Crown className="w-5 h-5 text-accent" />
                <h3 className="font-semibold text-text">Unlock Premium Features</h3>
              </div>
              <p className="text-muted text-sm">
                Get access to curated project snapshots, advanced trade guides, and AI-powered learning paths.
              </p>
            </div>
            <button className="btn-accent whitespace-nowrap">
              Upgrade for $5/mo
            </button>
          </div>
        </Card>
      )}
    </div>
  )
}

export default Dashboard
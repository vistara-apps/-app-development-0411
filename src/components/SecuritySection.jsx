import React from 'react'
import { CheckCircle, Circle, Shield, AlertTriangle } from 'lucide-react'
import Card from './Card'

const SecuritySection = ({ userProgress, updateProgress }) => {
  const securitySteps = [
    {
      id: 1,
      title: 'Use a Hardware Wallet',
      description: 'Store your crypto offline with a hardware wallet like Ledger or Trezor',
      priority: 'High',
      category: 'Storage'
    },
    {
      id: 2,
      title: 'Enable 2FA on Exchanges',
      description: 'Add two-factor authentication to all your exchange accounts',
      priority: 'High',
      category: 'Account Security'
    },
    {
      id: 3,
      title: 'Backup Your Seed Phrase',
      description: 'Write down and securely store your wallet recovery phrase',
      priority: 'Critical',
      category: 'Recovery'
    },
    {
      id: 4,
      title: 'Use Strong Passwords',
      description: 'Create unique, strong passwords for each crypto-related account',
      priority: 'High',
      category: 'Account Security'
    },
    {
      id: 5,
      title: 'Verify URLs Carefully',
      description: 'Always check website URLs to avoid phishing sites',
      priority: 'Medium',
      category: 'Phishing Protection'
    },
    {
      id: 6,
      title: 'Keep Software Updated',
      description: 'Regularly update your wallet software and operating system',
      priority: 'Medium',
      category: 'Maintenance'
    },
    {
      id: 7,
      title: 'Use Multiple Wallets',
      description: 'Diversify storage across multiple wallets and exchanges',
      priority: 'Medium',
      category: 'Risk Management'
    },
    {
      id: 8,
      title: 'Research Before Investing',
      description: 'Thoroughly research projects before investing any funds',
      priority: 'High',
      category: 'Due Diligence'
    }
  ]

  const isCompleted = (stepId) => userProgress.securitySteps.includes(stepId)
  
  const toggleStep = (stepId) => {
    if (isCompleted(stepId)) {
      // Remove from completed (for demo purposes)
      return
    } else {
      updateProgress('securitySteps', stepId)
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Critical': return 'text-red-400 bg-red-400/10'
      case 'High': return 'text-orange-400 bg-orange-400/10'
      case 'Medium': return 'text-yellow-400 bg-yellow-400/10'
      default: return 'text-blue-400 bg-blue-400/10'
    }
  }

  const completedCount = userProgress.securitySteps.length
  const totalSteps = securitySteps.length
  const progressPercentage = (completedCount / totalSteps) * 100

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-text mb-2">DIY Security Checklist</h1>
        <p className="text-muted">Protect your crypto assets with these essential security steps</p>
      </div>

      {/* Progress Overview */}
      <Card className="bg-gradient-to-r from-green-500/10 to-blue-500/10 border-green-500/20">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
            <Shield className="w-6 h-6 text-green-400" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-text mb-1">Security Progress</h3>
            <p className="text-muted text-sm">
              {completedCount} of {totalSteps} security steps completed
            </p>
            <div className="w-full bg-border rounded-full h-2 mt-2">
              <div 
                className="bg-gradient-to-r from-green-400 to-blue-400 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-green-400">{Math.round(progressPercentage)}%</div>
            <div className="text-sm text-muted">Complete</div>
          </div>
        </div>
      </Card>

      {/* Security Steps */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {securitySteps.map((step) => {
          const completed = isCompleted(step.id)
          
          return (
            <Card 
              key={step.id}
              className={`cursor-pointer transition-all ${
                completed ? 'border-green-500/30 bg-green-500/5' : 'hover:border-primary/50'
              }`}
              onClick={() => toggleStep(step.id)}
            >
              <div className="flex items-start space-x-4">
                <div className="mt-1">
                  {completed ? (
                    <CheckCircle className="w-6 h-6 text-green-400" />
                  ) : (
                    <Circle className="w-6 h-6 text-muted" />
                  )}
                </div>
                
                <div className="flex-1 space-y-3">
                  <div>
                    <h3 className={`font-semibold ${completed ? 'text-green-400' : 'text-text'}`}>
                      {step.title}
                    </h3>
                    <p className="text-muted text-sm mt-1">{step.description}</p>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 text-xs rounded-full ${getPriorityColor(step.priority)}`}>
                        {step.priority}
                      </span>
                      <span className="text-xs text-muted">{step.category}</span>
                    </div>
                    
                    {step.priority === 'Critical' && !completed && (
                      <AlertTriangle className="w-4 h-4 text-red-400" />
                    )}
                  </div>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Security Tips */}
      <Card className="border-yellow-500/20 bg-yellow-500/5">
        <div className="flex items-start space-x-3">
          <AlertTriangle className="w-5 h-5 text-yellow-400 mt-0.5" />
          <div>
            <h3 className="font-semibold text-text mb-2">Security Reminder</h3>
            <p className="text-muted text-sm">
              Never share your private keys or seed phrases with anyone. Legitimate services will never ask for this information.
              If you're unsure about a security practice, research it thoroughly or consult with experienced crypto users.
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default SecuritySection
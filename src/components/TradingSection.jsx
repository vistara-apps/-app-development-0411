import React from 'react'
import { TrendingUp, CheckCircle, Clock, Lock, ExternalLink } from 'lucide-react'
import Card from './Card'

const TradingSection = ({ userProgress, updateProgress, isPremium }) => {
  const tradeGuides = [
    {
      id: 1,
      title: 'Buy Your First Bitcoin',
      description: 'Step-by-step guide to purchasing Bitcoin on Coinbase',
      difficulty: 'Beginner',
      duration: '5 min',
      isPremium: false,
      steps: [
        'Create a Coinbase account',
        'Complete identity verification',
        'Link your bank account or card',
        'Navigate to "Buy/Sell"',
        'Select Bitcoin (BTC)',
        'Enter the amount to purchase',
        'Review and confirm transaction'
      ]
    },
    {
      id: 2,
      title: 'Transfer Crypto to Wallet',
      description: 'How to move your crypto from exchange to personal wallet',
      difficulty: 'Beginner',
      duration: '4 min',
      isPremium: false,
      steps: [
        'Set up your personal wallet',
        'Find your wallet address',
        'Go to exchange withdrawal page',
        'Enter wallet address carefully',
        'Set withdrawal amount',
        'Pay network fees',
        'Confirm transaction'
      ]
    },
    {
      id: 3,
      title: 'Dollar-Cost Averaging',
      description: 'Set up recurring crypto purchases to reduce risk',
      difficulty: 'Intermediate',
      duration: '6 min',
      isPremium: true,
      steps: [
        'Choose your investment amount',
        'Select purchase frequency',
        'Set up recurring buy orders',
        'Monitor your average cost',
        'Adjust strategy as needed'
      ]
    },
    {
      id: 4,
      title: 'Using DEX for Trading',
      description: 'Trade on decentralized exchanges like Uniswap',
      difficulty: 'Advanced',
      duration: '8 min',
      isPremium: true,
      steps: [
        'Connect your wallet to DEX',
        'Ensure you have ETH for gas',
        'Select tokens to swap',
        'Check slippage settings',
        'Confirm transaction in wallet',
        'Wait for confirmation'
      ]
    },
    {
      id: 5,
      title: 'Reading Charts & Analysis',
      description: 'Basic technical analysis for crypto trading',
      difficulty: 'Intermediate',
      duration: '10 min',
      isPremium: true,
      steps: [
        'Understand candlestick patterns',
        'Learn support and resistance',
        'Use moving averages',
        'Identify trend patterns',
        'Practice with demo accounts'
      ]
    }
  ]

  const [selectedGuide, setSelectedGuide] = React.useState(null)
  const [completedSteps, setCompletedSteps] = React.useState({})

  const isCompleted = (guideId) => userProgress.completedTrades.includes(guideId)
  const canAccess = (guide) => !guide.isPremium || isPremium

  const handleGuideClick = (guide) => {
    if (canAccess(guide)) {
      setSelectedGuide(guide)
      if (!completedSteps[guide.id]) {
        setCompletedSteps(prev => ({
          ...prev,
          [guide.id]: []
        }))
      }
    }
  }

  const toggleStep = (stepIndex) => {
    const guideId = selectedGuide.id
    setCompletedSteps(prev => {
      const currentSteps = prev[guideId] || []
      const isStepCompleted = currentSteps.includes(stepIndex)
      
      return {
        ...prev,
        [guideId]: isStepCompleted 
          ? currentSteps.filter(i => i !== stepIndex)
          : [...currentSteps, stepIndex]
      }
    })
  }

  const markGuideAsCompleted = () => {
    if (!isCompleted(selectedGuide.id)) {
      updateProgress('completedTrades', selectedGuide.id)
    }
    setSelectedGuide(null)
  }

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'text-green-400 bg-green-400/10'
      case 'Intermediate': return 'text-yellow-400 bg-yellow-400/10'
      case 'Advanced': return 'text-red-400 bg-red-400/10'
      default: return 'text-blue-400 bg-blue-400/10'
    }
  }

  if (selectedGuide) {
    const guideSteps = completedSteps[selectedGuide.id] || []
    const completedCount = guideSteps.length
    const totalSteps = selectedGuide.steps.length
    const progressPercentage = (completedCount / totalSteps) * 100

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Card>
          <div className="flex items-center justify-between mb-6">
            <button 
              onClick={() => setSelectedGuide(null)}
              className="text-muted hover:text-text"
            >
              ← Back to Trading Guides
            </button>
            <div className="flex items-center space-x-4">
              <span className={`px-3 py-1 text-sm rounded-full ${getDifficultyColor(selectedGuide.difficulty)}`}>
                {selectedGuide.difficulty}
              </span>
              <div className="flex items-center space-x-2 text-muted text-sm">
                <Clock className="w-4 h-4" />
                <span>{selectedGuide.duration}</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-text mb-4">{selectedGuide.title}</h1>
              <p className="text-lg text-muted">{selectedGuide.description}</p>
            </div>

            {/* Progress */}
            <div className="bg-surface rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-text font-medium">Progress</span>
                <span className="text-muted text-sm">{completedCount}/{totalSteps} steps</span>
              </div>
              <div className="w-full bg-border rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </div>
            
            {/* Steps */}
            <div className="space-y-3">
              <h3 className="text-xl font-semibold text-text">Steps to Follow</h3>
              {selectedGuide.steps.map((step, index) => {
                const isStepCompleted = guideSteps.includes(index)
                
                return (
                  <div 
                    key={index}
                    className={`flex items-center space-x-3 p-4 rounded-lg border cursor-pointer transition-all ${
                      isStepCompleted 
                        ? 'border-green-500/30 bg-green-500/5' 
                        : 'border-border hover:border-primary/50'
                    }`}
                    onClick={() => toggleStep(index)}
                  >
                    <div className="flex-shrink-0">
                      {isStepCompleted ? (
                        <CheckCircle className="w-6 h-6 text-green-400" />
                      ) : (
                        <div className="w-6 h-6 rounded-full border-2 border-muted flex items-center justify-center">
                          <span className="text-xs text-muted">{index + 1}</span>
                        </div>
                      )}
                    </div>
                    <span className={`${isStepCompleted ? 'text-green-400 line-through' : 'text-text'}`}>
                      {step}
                    </span>
                  </div>
                )
              })}
            </div>
            
            <div className="flex justify-end space-x-3">
              <button 
                onClick={() => setSelectedGuide(null)}
                className="px-6 py-3 text-muted hover:text-text border border-border rounded-lg transition-colors"
              >
                Save Progress
              </button>
              <button 
                onClick={markGuideAsCompleted}
                className="btn-primary"
                disabled={isCompleted(selectedGuide.id)}
              >
                {isCompleted(selectedGuide.id) ? 'Completed' : 'Mark as Complete'}
              </button>
            </div>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-text mb-2">Beginner-Friendly Trade Guides</h1>
        <p className="text-muted">Step-by-step walkthroughs for common cryptocurrency transactions</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tradeGuides.map((guide) => {
          const completed = isCompleted(guide.id)
          const accessible = canAccess(guide)
          
          return (
            <Card 
              key={guide.id}
              className={`relative ${accessible ? 'cursor-pointer hover:border-primary/50' : 'opacity-50'} transition-all`}
              onClick={() => handleGuideClick(guide)}
            >
              {guide.isPremium && (
                <div className="absolute top-4 right-4">
                  {!isPremium ? (
                    <Lock className="w-5 h-5 text-accent" />
                  ) : (
                    <div className="w-5 h-5 bg-accent rounded text-black flex items-center justify-center text-xs font-bold">
                      P
                    </div>
                  )}
                </div>
              )}
              
              {completed && (
                <div className="absolute top-4 left-4">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                </div>
              )}

              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <span className={`px-2 py-1 text-xs rounded-full ${getDifficultyColor(guide.difficulty)}`}>
                    {guide.difficulty}
                  </span>
                </div>
                
                <div>
                  <h3 className="font-semibold text-text mb-2">{guide.title}</h3>
                  <p className="text-muted text-sm">{guide.description}</p>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-muted text-sm">
                    <Clock className="w-4 h-4" />
                    <span>{guide.duration}</span>
                  </div>
                  
                  {completed && (
                    <span className="text-green-400 text-sm font-medium">Completed</span>
                  )}
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Trading Resources */}
      <Card className="border-blue-500/20 bg-blue-500/5">
        <div className="flex items-start space-x-3">
          <TrendingUp className="w-5 h-5 text-blue-400 mt-0.5" />
          <div>
            <h3 className="font-semibold text-text mb-2">Trading Safety Tips</h3>
            <ul className="text-muted text-sm space-y-1">
              <li>• Never invest more than you can afford to lose</li>
              <li>• Start with small amounts to learn the process</li>
              <li>• Always double-check wallet addresses before sending</li>
              <li>• Research exchange fees before trading</li>
              <li>• Keep records of all transactions for tax purposes</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default TradingSection
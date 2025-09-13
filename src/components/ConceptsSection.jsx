import React from 'react'
import { Clock, CheckCircle, Lock } from 'lucide-react'
import Card from './Card'

const ConceptsSection = ({ userProgress, updateProgress, isPremium }) => {
  const concepts = [
    {
      id: 1,
      title: 'What is Bitcoin?',
      description: 'Learn the basics of the first cryptocurrency',
      duration: '2 min',
      category: 'Basics',
      isPremium: false,
      content: 'Bitcoin is a decentralized digital currency that operates without a central bank or government. Created in 2009 by an anonymous person or group known as Satoshi Nakamoto, Bitcoin allows peer-to-peer transactions without intermediaries.'
    },
    {
      id: 2,
      title: 'Understanding Blockchain',
      description: 'How blockchain technology works',
      duration: '3 min',
      category: 'Technology',
      isPremium: false,
      content: 'A blockchain is a distributed ledger technology that maintains a continuously growing list of records, called blocks, which are linked and secured using cryptography. Each block contains a hash of the previous block, timestamp, and transaction data.'
    },
    {
      id: 3,
      title: 'Cryptocurrency Wallets',
      description: 'Different types of crypto wallets explained',
      duration: '2 min',
      category: 'Storage',
      isPremium: false,
      content: 'Cryptocurrency wallets are digital tools that store your private keys and allow you to send, receive, and manage your crypto. There are hot wallets (connected to internet) and cold wallets (offline storage).'
    },
    {
      id: 4,
      title: 'DeFi Fundamentals',
      description: 'Introduction to Decentralized Finance',
      duration: '4 min',
      category: 'Advanced',
      isPremium: true,
      content: 'DeFi refers to financial services built on blockchain technology that operate without traditional intermediaries like banks. It includes lending, borrowing, trading, and earning yield on cryptocurrency assets.'
    },
    {
      id: 5,
      title: 'Smart Contracts',
      description: 'Self-executing contracts explained',
      duration: '3 min',
      category: 'Technology',
      isPremium: true,
      content: 'Smart contracts are self-executing contracts with terms directly written into code. They automatically execute when predetermined conditions are met, eliminating the need for intermediaries.'
    }
  ]

  const [selectedConcept, setSelectedConcept] = React.useState(null)

  const isCompleted = (conceptId) => userProgress.completedConcepts.includes(conceptId)
  const canAccess = (concept) => !concept.isPremium || isPremium

  const handleConceptClick = (concept) => {
    if (canAccess(concept)) {
      setSelectedConcept(concept)
    }
  }

  const markAsCompleted = (conceptId) => {
    if (!isCompleted(conceptId)) {
      updateProgress('completedConcepts', conceptId)
    }
    setSelectedConcept(null)
  }

  if (selectedConcept) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Card>
          <div className="flex items-center justify-between mb-6">
            <button 
              onClick={() => setSelectedConcept(null)}
              className="text-muted hover:text-text"
            >
              ← Back to Concepts
            </button>
            <div className="flex items-center space-x-2 text-muted text-sm">
              <Clock className="w-4 h-4" />
              <span>{selectedConcept.duration}</span>
            </div>
          </div>
          
          <div className="space-y-6">
            <div>
              <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm rounded-full mb-4">
                {selectedConcept.category}
              </div>
              <h1 className="text-3xl font-bold text-text mb-4">{selectedConcept.title}</h1>
              <p className="text-lg text-muted">{selectedConcept.description}</p>
            </div>
            
            <div className="prose prose-invert max-w-none">
              <p className="text-text leading-relaxed">{selectedConcept.content}</p>
            </div>
            
            <div className="flex justify-end">
              <button 
                onClick={() => markAsCompleted(selectedConcept.id)}
                className="btn-primary"
                disabled={isCompleted(selectedConcept.id)}
              >
                {isCompleted(selectedConcept.id) ? 'Completed' : 'Mark as Complete'}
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
        <h1 className="text-3xl font-bold text-text mb-2">Bite-sized Crypto Concepts</h1>
        <p className="text-muted">Learn cryptocurrency fundamentals in under 2 minutes each</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {concepts.map((concept) => {
          const completed = isCompleted(concept.id)
          const accessible = canAccess(concept)
          
          return (
            <Card 
              key={concept.id}
              className={`relative ${accessible ? 'cursor-pointer hover:border-primary/50' : 'opacity-50'} transition-all`}
              onClick={() => handleConceptClick(concept)}
            >
              {concept.isPremium && (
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
                <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                  {concept.category}
                </div>
                
                <div>
                  <h3 className="font-semibold text-text mb-2">{concept.title}</h3>
                  <p className="text-muted text-sm">{concept.description}</p>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-muted text-sm">
                    <Clock className="w-4 h-4" />
                    <span>{concept.duration}</span>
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
    </div>
  )
}

export default ConceptsSection
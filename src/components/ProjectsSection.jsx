import React from 'react'
import { Star, TrendingUp, Shield, AlertTriangle, ExternalLink, Lock, Crown } from 'lucide-react'
import Card from './Card'

const ProjectsSection = ({ isPremium }) => {
  const projects = [
    {
      id: 1,
      name: 'Chainlink',
      symbol: 'LINK',
      description: 'Decentralized oracle network connecting smart contracts to real-world data',
      website: 'https://chain.link',
      riskScore: 2,
      category: 'Infrastructure',
      marketCap: '$8.2B',
      isPremium: false,
      keyPoints: [
        'Leading oracle solution',
        'Strong partnerships',
        'Proven technology'
      ]
    },
    {
      id: 2,
      name: 'Polygon',
      symbol: 'MATIC',
      description: 'Layer 2 scaling solution for Ethereum with fast and cheap transactions',
      website: 'https://polygon.technology',
      riskScore: 3,
      category: 'Scaling',
      marketCap: '$4.1B',
      isPremium: false,
      keyPoints: [
        'Ethereum scaling',
        'Low transaction fees',
        'Growing ecosystem'
      ]
    },
    {
      id: 3,
      name: 'Arbitrum',
      symbol: 'ARB',
      description: 'Optimistic rollup solution providing faster and cheaper Ethereum transactions',
      website: 'https://arbitrum.io',
      riskScore: 4,
      category: 'Layer 2',
      marketCap: '$2.8B',
      isPremium: true,
      keyPoints: [
        'Optimistic rollups',
        'EVM compatibility',
        'Developer friendly'
      ]
    },
    {
      id: 4,
      name: 'Render Token',
      symbol: 'RNDR',
      description: 'Decentralized GPU rendering network for digital content creation',
      website: 'https://rendertoken.com',
      riskScore: 5,
      category: 'Computing',
      marketCap: '$1.2B',
      isPremium: true,
      keyPoints: [
        'GPU rendering network',
        'AI/ML applications',
        'Growing demand'
      ]
    },
    {
      id: 5,
      name: 'The Graph',
      symbol: 'GRT',
      description: 'Indexing protocol for querying blockchain data across networks',
      website: 'https://thegraph.com',
      riskScore: 4,
      category: 'Infrastructure',
      marketCap: '$950M',
      isPremium: true,
      keyPoints: [
        'Data indexing protocol',
        'Multi-chain support',
        'Developer adoption'
      ]
    },
    {
      id: 6,
      name: 'Immutable X',
      symbol: 'IMX',
      description: 'NFT-focused Layer 2 solution with zero gas fees for minting and trading',
      website: 'https://immutable.com',
      riskScore: 6,
      category: 'NFTs',
      marketCap: '$780M',
      isPremium: true,
      keyPoints: [
        'NFT-focused L2',
        'Zero gas fees',
        'Gaming partnerships'
      ]
    }
  ]

  const getRiskColor = (score) => {
    if (score <= 2) return 'text-green-400 bg-green-400/10'
    if (score <= 4) return 'text-yellow-400 bg-yellow-400/10'
    return 'text-red-400 bg-red-400/10'
  }

  const getRiskLabel = (score) => {
    if (score <= 2) return 'Low Risk'
    if (score <= 4) return 'Medium Risk'
    return 'High Risk'
  }

  const canAccess = (project) => !project.isPremium || isPremium

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text mb-2">Curated Project Snapshots</h1>
          <p className="text-muted">Vetted cryptocurrency projects with risk assessments</p>
        </div>
        
        {!isPremium && (
          <div className="hidden sm:flex items-center space-x-2 text-accent">
            <Crown className="w-5 h-5" />
            <span className="text-sm font-medium">Upgrade for full access</span>
          </div>
        )}
      </div>

      {/* Premium Upgrade Banner */}
      {!isPremium && (
        <Card className="bg-gradient-to-r from-accent/10 to-primary/10 border-accent/20">
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
            <div className="text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start space-x-2 mb-2">
                <Star className="w-5 h-5 text-accent" />
                <h3 className="font-semibold text-text">Premium Project Analysis</h3>
              </div>
              <p className="text-muted text-sm">
                Get access to detailed project snapshots, risk assessments, and investment insights.
              </p>
            </div>
            <button className="btn-accent whitespace-nowrap">
              Upgrade for $5/mo
            </button>
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => {
          const accessible = canAccess(project)
          
          return (
            <Card 
              key={project.id}
              className={`relative ${!accessible ? 'opacity-50' : ''} transition-all`}
            >
              {project.isPremium && (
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

              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-text text-lg">{project.name}</h3>
                    <p className="text-muted text-sm">{project.symbol}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-text">{project.marketCap}</div>
                    <div className="text-xs text-muted">Market Cap</div>
                  </div>
                </div>

                {/* Category and Risk */}
                <div className="flex items-center space-x-2">
                  <span className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                    {project.category}
                  </span>
                  <span className={`px-3 py-1 text-sm rounded-full ${getRiskColor(project.riskScore)}`}>
                    {getRiskLabel(project.riskScore)}
                  </span>
                </div>

                {/* Description */}
                <p className="text-muted text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Key Points */}
                {accessible && (
                  <div className="space-y-2">
                    <h4 className="text-text font-medium text-sm">Key Points:</h4>
                    <ul className="space-y-1">
                      {project.keyPoints.map((point, index) => (
                        <li key={index} className="text-muted text-sm flex items-center space-x-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, index) => (
                      <Star 
                        key={index}
                        className={`w-4 h-4 ${
                          index < Math.max(1, 6 - project.riskScore) 
                            ? 'text-yellow-400 fill-current' 
                            : 'text-border'
                        }`}
                      />
                    ))}
                  </div>
                  
                  {accessible && (
                    <a 
                      href={project.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 text-primary hover:text-primary/80 text-sm"
                    >
                      <span>Learn More</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>

                {/* Locked Content Overlay */}
                {!accessible && (
                  <div className="absolute inset-0 bg-background/50 backdrop-blur-sm rounded-lg flex items-center justify-center">
                    <div className="text-center space-y-2">
                      <Lock className="w-8 h-8 text-accent mx-auto" />
                      <p className="text-accent font-medium">Premium Content</p>
                      <p className="text-muted text-sm">Upgrade to view details</p>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          )
        })}
      </div>

      {/* Disclaimer */}
      <Card className="border-yellow-500/20 bg-yellow-500/5">
        <div className="flex items-start space-x-3">
          <AlertTriangle className="w-5 h-5 text-yellow-400 mt-0.5" />
          <div>
            <h3 className="font-semibold text-text mb-2">Investment Disclaimer</h3>
            <p className="text-muted text-sm">
              These project snapshots are for educational purposes only and should not be considered financial advice. 
              Always do your own research (DYOR) before investing in any cryptocurrency project. 
              Past performance does not guarantee future results, and all investments carry risk of loss.
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default ProjectsSection
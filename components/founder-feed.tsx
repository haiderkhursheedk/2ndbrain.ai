"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Bookmark, ExternalLink, Heart, MessageCircle, Share, TrendingUp, Zap, Users } from "lucide-react"

interface FeedItem {
  id: string
  type: "tool" | "thread" | "update" | "tip"
  title: string
  description: string
  author: string
  url?: string
  tags: string[]
  engagement: {
    likes: number
    comments: number
    shares: number
  }
  timestamp: string
  saved?: boolean
}

export default function FounderFeed() {
  const [feedItems, setFeedItems] = useState<FeedItem[]>([])
  const [filter, setFilter] = useState<string>("all")

  useEffect(() => {
    // Simulate loading personalized feed
    const mockFeedItems: FeedItem[] = [
      {
        id: "1",
        type: "tool",
        title: "Supabase Edge Functions",
        description:
          "Deploy serverless functions at the edge with Supabase. Perfect for AI-powered applications that need low latency.",
        author: "Supabase",
        url: "https://supabase.com/edge-functions",
        tags: ["backend", "serverless", "ai"],
        engagement: { likes: 234, comments: 45, shares: 67 },
        timestamp: "2h ago",
      },
      {
        id: "2",
        type: "thread",
        title: "How I built my SaaS to $10k MRR in 6 months",
        description:
          "A detailed breakdown of my journey from idea to $10k monthly recurring revenue. Key lessons learned and mistakes to avoid.",
        author: "@startupfounder",
        tags: ["saas", "growth", "revenue"],
        engagement: { likes: 892, comments: 156, shares: 234 },
        timestamp: "4h ago",
      },
      {
        id: "3",
        type: "update",
        title: "OpenAI GPT-4 Turbo Price Drop",
        description:
          "OpenAI just announced a 50% price reduction for GPT-4 Turbo. This is huge for AI-powered startups!",
        author: "OpenAI",
        tags: ["ai", "pricing", "openai"],
        engagement: { likes: 1234, comments: 89, shares: 445 },
        timestamp: "6h ago",
      },
      {
        id: "4",
        type: "tip",
        title: "The 5-minute user interview technique",
        description:
          "How to get valuable user feedback in just 5 minutes. Perfect for busy founders who need quick insights.",
        author: "@uxresearcher",
        tags: ["user-research", "feedback", "product"],
        engagement: { likes: 567, comments: 78, shares: 123 },
        timestamp: "8h ago",
      },
      {
        id: "5",
        type: "tool",
        title: "Framer Motion 11.0",
        description:
          "New version of Framer Motion with improved performance and new animation features. Great for creating engaging UIs.",
        author: "Framer",
        url: "https://framer.com/motion",
        tags: ["frontend", "animation", "ui"],
        engagement: { likes: 345, comments: 23, shares: 89 },
        timestamp: "12h ago",
      },
    ]
    setFeedItems(mockFeedItems)
  }, [])

  const toggleSave = (itemId: string) => {
    setFeedItems((items) => items.map((item) => (item.id === itemId ? { ...item, saved: !item.saved } : item)))
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "tool":
        return Zap
      case "thread":
        return MessageCircle
      case "update":
        return TrendingUp
      case "tip":
        return Users
      default:
        return MessageCircle
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "tool":
        return "bg-purple-100 text-purple-800"
      case "thread":
        return "bg-blue-100 text-blue-800"
      case "update":
        return "bg-green-100 text-green-800"
      case "tip":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const filteredItems = filter === "all" ? feedItems : feedItems.filter((item) => item.type === filter)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">FounderFeed</h2>
          <p className="text-gray-600">Curated tools, insights, and updates for your startup journey</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex space-x-2 overflow-x-auto pb-2">
        {["all", "tool", "thread", "update", "tip"].map((filterType) => (
          <Button
            key={filterType}
            variant={filter === filterType ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter(filterType)}
            className="whitespace-nowrap"
          >
            {filterType === "all" ? "All" : filterType.charAt(0).toUpperCase() + filterType.slice(1)}s
          </Button>
        ))}
      </div>

      {/* Feed Items */}
      <div className="space-y-4">
        {filteredItems.map((item) => {
          const IconComponent = getTypeIcon(item.type)
          return (
            <Card key={item.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${getTypeColor(item.type)}`}>
                      <IconComponent className="h-4 w-4" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{item.title}</CardTitle>
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <span>{item.author}</span>
                        <span>•</span>
                        <span>{item.timestamp}</span>
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleSave(item.id)}
                    className={item.saved ? "text-blue-600" : "text-gray-400"}
                  >
                    <Bookmark className={`h-4 w-4 ${item.saved ? "fill-current" : ""}`} />
                  </Button>
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                <CardDescription className="text-base mb-4">{item.description}</CardDescription>

                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Heart className="h-4 w-4" />
                      <span>{item.engagement.likes}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MessageCircle className="h-4 w-4" />
                      <span>{item.engagement.comments}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Share className="h-4 w-4" />
                      <span>{item.engagement.shares}</span>
                    </div>
                    {item.url && (
                      <Button variant="ghost" size="sm" asChild>
                        <a href={item.url} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-12">
          <TrendingUp className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No items found</h3>
          <p className="text-gray-500">Try adjusting your filter or check back later for new content.</p>
        </div>
      )}
    </div>
  )
}

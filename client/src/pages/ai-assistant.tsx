import { useState, useRef, useEffect } from "react";
import { Sidebar } from "@/components/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useIsMobile } from "@/hooks/use-mobile";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import {
  Send,
  Sparkles,
  Lightbulb,
  TrendingUp,
  Target,
  Wand2,
  Copy,
  ThumbsUp,
  ThumbsDown,
  RefreshCw,
  MessageSquare,
  Zap,
  BookOpen,
  BarChart3,
  Calendar,
  Hash,
  Users,
} from "lucide-react";
import {
  SiFacebook,
  SiInstagram,
  SiLinkedin,
  SiYoutube,
  SiTiktok,
  SiTwitter,
} from "react-icons/si";

const platformIcons = {
  facebook: SiFacebook,
  instagram: SiInstagram,
  linkedin: SiLinkedin,
  twitter: SiTwitter,
  youtube: SiYoutube,
  tiktok: SiTiktok,
};

const CONTENT_SUGGESTIONS = [
  "Create a week's worth of social media posts about [topic]",
  "Write an engaging LinkedIn article about industry trends",
  "Generate Instagram captions for product showcase",
  "Create Twitter thread about company culture",
  "Write Facebook post announcing new feature",
  "Generate hashtags for [topic] campaign",
  "Create content calendar for the next month",
  "Write engaging stories for Instagram/Facebook",
];

const QUICK_ACTIONS = [
  {
    icon: Hash,
    label: "Generate Hashtags",
    description: "Get trending hashtags for your content",
  },
  {
    icon: Calendar,
    label: "Content Calendar",
    description: "Plan your posting schedule",
  },
  {
    icon: TrendingUp,
    label: "Trend Analysis",
    description: "Discover what's trending in your industry",
  },
  {
    icon: Target,
    label: "Audience Insights",
    description: "Learn about your target audience",
  },
  {
    icon: BarChart3,
    label: "Performance Tips",
    description: "Get tips to improve engagement",
  },
  {
    icon: BookOpen,
    label: "Content Ideas",
    description: "Fresh ideas for your next post",
  },
];

interface Message {
  id: string;
  type: "user" | "assistant";
  content: string;
  timestamp: Date;
  suggestions?: string[];
}

export default function AIAssistant() {
  const isMobile = useIsMobile();
  const { user } = useAuth();
  const { toast } = useToast();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "assistant",
      content:
        "Hello! I'm your AI assistant for social media content creation. I can help you generate posts, analyze trends, create hashtags, and optimize your content strategy. What would you like to work on today?",
      timestamp: new Date(),
      suggestions: [
        "Generate content for Instagram",
        "Create a content calendar",
        "Analyze my performance",
        "Suggest trending hashtags",
      ],
    },
  ]);

  const [inputMessage, setInputMessage] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  // Scroll to bottom when new messages are added
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // AI content generation mutation
  const generateResponseMutation = useMutation({
    mutationFn: async (message: string) => {
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message,
          context: "social_media_assistant",
          userId: user?.id,
        }),
      });
      if (!response.ok) throw new Error("Failed to generate response");
      return response.json();
    },
    onSuccess: (data) => {
      const assistantMessage: Message = {
        id: Date.now().toString(),
        type: "assistant",
        content: data.response,
        timestamp: new Date(),
        suggestions: data.suggestions || [],
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsGenerating(false);
    },
    onError: () => {
      setIsGenerating(false);
      // Add fallback response for development
      const fallbackMessage: Message = {
        id: Date.now().toString(),
        type: "assistant",
        content:
          "I'd be happy to help you with that! Here are some suggestions based on your request.",
        timestamp: new Date(),
        suggestions: [
          "Create engaging Instagram posts",
          "Write professional LinkedIn content",
          "Generate Twitter threads",
          "Develop content strategy",
        ],
      };
      setMessages((prev) => [...prev, fallbackMessage]);

      toast({
        title: "Using Demo Mode",
        description:
          "AI responses are simulated. Connect your API keys for full functionality.",
        variant: "default",
      });
    },
  });

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputMessage,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsGenerating(true);

    // Generate AI response
    generateResponseMutation.mutate(inputMessage);
  };

  const handleQuickAction = (action: any) => {
    const message = `Help me with: ${action.label} - ${action.description}`;
    setInputMessage(message);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputMessage(suggestion);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "Content copied to clipboard.",
    });
  };

  return (
    <div className="flex h-screen bg-background">
      {!isMobile && <Sidebar />}

      <div className="flex-1 flex flex-col overflow-hidden">
        <header
          className={`bg-card shadow-sm border-b border-border px-6 py-4 ${isMobile ? "pt-16" : ""}`}
        >
          <div className="flex items-center justify-between">
            <div>
              <h1
                className={`font-display font-bold text-foreground ${isMobile ? "text-xl" : "text-2xl"}`}
              >
                AI Content Assistant
              </h1>
              <p
                className={`text-muted-foreground ${isMobile ? "text-sm" : "text-base"}`}
              >
                Get AI-powered content suggestions and insights
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="flex items-center gap-1">
                <Zap className="h-3 w-3" />
                {user?.aiCreditsUsed || 0} / {user?.aiCreditsLimit || 100}{" "}
                credits
              </Badge>
            </div>
          </div>
        </header>

        <main className={`flex-1 overflow-hidden ${isMobile ? "pb-20" : ""}`}>
          <div className="h-full flex">
            {/* Chat Interface */}
            <div className="flex-1 flex flex-col">
              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] p-4 rounded-lg ${
                        message.type === "user"
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted"
                      }`}
                    >
                      {message.type === "assistant" && (
                        <div className="flex items-center gap-2 mb-2">
                          <Sparkles className="h-4 w-4 text-yellow-500" />
                          <span className="text-sm font-medium">
                            AI Assistant
                          </span>
                        </div>
                      )}

                      <p className="whitespace-pre-wrap">{message.content}</p>

                      {message.type === "assistant" && (
                        <div className="flex items-center gap-2 mt-3">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => copyToClipboard(message.content)}
                          >
                            <Copy className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="ghost">
                            <ThumbsUp className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="ghost">
                            <ThumbsDown className="h-3 w-3" />
                          </Button>
                        </div>
                      )}

                      {message.suggestions &&
                        message.suggestions.length > 0 && (
                          <div className="mt-3 space-y-2">
                            <p className="text-sm font-medium">Suggestions:</p>
                            <div className="flex flex-wrap gap-2">
                              {message.suggestions.map((suggestion, index) => (
                                <Button
                                  key={index}
                                  size="sm"
                                  variant="outline"
                                  onClick={() =>
                                    handleSuggestionClick(suggestion)
                                  }
                                  className="text-xs"
                                >
                                  {suggestion}
                                </Button>
                              ))}
                            </div>
                          </div>
                        )}
                    </div>
                  </div>
                ))}

                {isGenerating && (
                  <div className="flex justify-start">
                    <div className="bg-muted p-4 rounded-lg">
                      <div className="flex items-center gap-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
                        <span className="text-sm">AI is thinking...</span>
                      </div>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="border-t bg-card p-4">
                <div className="flex gap-2">
                  <Input
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    placeholder="Ask me anything about social media content..."
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    className="flex-1"
                  />
                  <Button
                    onClick={handleSendMessage}
                    disabled={!inputMessage.trim() || isGenerating}
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>

                {/* Quick Suggestions */}
                <div className="mt-3 flex flex-wrap gap-2">
                  {CONTENT_SUGGESTIONS.slice(0, 4).map((suggestion, index) => (
                    <Button
                      key={index}
                      size="sm"
                      variant="ghost"
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="text-xs"
                    >
                      {suggestion}
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar - Quick Actions */}
            {!isMobile && (
              <div className="w-80 border-l bg-card/50 p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Lightbulb className="h-4 w-4" />
                  Quick Actions
                </h3>

                <div className="space-y-3">
                  {QUICK_ACTIONS.map((action, index) => (
                    <Card
                      key={index}
                      className="cursor-pointer hover:shadow-md transition-shadow"
                      onClick={() => handleQuickAction(action)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          <div className="bg-primary/10 p-2 rounded">
                            <action.icon className="h-4 w-4 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium text-sm">
                              {action.label}
                            </h4>
                            <p className="text-xs text-muted-foreground mt-1">
                              {action.description}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Recent Content Ideas */}
                <div className="mt-6">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <BookOpen className="h-4 w-4" />
                    Content Ideas
                  </h3>

                  <div className="space-y-2">
                    {[
                      "Share behind-the-scenes content",
                      "Create user-generated content campaigns",
                      "Post industry news and insights",
                      "Showcase customer testimonials",
                      "Share team member spotlights",
                    ].map((idea, index) => (
                      <div
                        key={index}
                        className="p-3 bg-muted rounded cursor-pointer hover:bg-muted/80"
                        onClick={() =>
                          handleSuggestionClick(
                            `Help me create content about: ${idea}`
                          )
                        }
                      >
                        <p className="text-sm">{idea}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

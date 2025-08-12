import { useState, useEffect } from "react";
import { Sidebar } from "@/components/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/hooks/useAuth";
import { useIsMobile } from "@/hooks/use-mobile";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  Wand2,
  Calendar,
  Clock,
  Image as ImageIcon,
  Video,
  Hash,
  Target,
  Lightbulb,
  Send,
  Save,
  Sparkles,
  X,
  Plus,
  Settings,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";

const PLATFORMS = [
  { id: "facebook", name: "Facebook", icon: Facebook, color: "#1877F2" },
  { id: "instagram", name: "Instagram", icon: Instagram, color: "#E4405F" },
  { id: "twitter", name: "Twitter", icon: Twitter, color: "#1DA1F2" },
  { id: "linkedin", name: "LinkedIn", icon: Linkedin, color: "#0A66C2" },
  { id: "youtube", name: "YouTube", icon: Youtube, color: "#FF0000" },
];

const CONTENT_TYPES = [
  {
    id: "promotional",
    name: "Promotional",
    description: "Sales and product content",
  },
  { id: "educational", name: "Educational", description: "Tips and tutorials" },
  {
    id: "entertainment",
    name: "Entertainment",
    description: "Fun and engaging content",
  },
  {
    id: "news",
    name: "News & Updates",
    description: "Company and industry news",
  },
  {
    id: "user-generated",
    name: "User Generated",
    description: "Customer content and testimonials",
  },
];

const TONES = [
  {
    id: "professional",
    name: "Professional",
    description: "Formal and business-focused",
  },
  { id: "casual", name: "Casual", description: "Friendly and conversational" },
  { id: "humorous", name: "Humorous", description: "Funny and entertaining" },
  {
    id: "educational",
    name: "Educational",
    description: "Informative and helpful",
  },
  {
    id: "inspiring",
    name: "Inspiring",
    description: "Motivational and uplifting",
  },
];

export default function Compose() {
  const { user } = useAuth();
  const isMobile = useIsMobile();
  const { toast } = useToast();

  // Form state
  const [content, setContent] = useState("");
  const [topic, setTopic] = useState("");
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [contentType, setContentType] = useState("");
  const [tone, setTone] = useState("");
  const [hashtags, setHashtags] = useState<string[]>([]);
  const [newHashtag, setNewHashtag] = useState("");
  const [scheduledAt, setScheduledAt] = useState("");
  const [aiGenerating, setAiGenerating] = useState(false);
  const [selectedTab, setSelectedTab] = useState("content");

  // Fetch connected accounts
  const { data: connectedAccounts } = useQuery({
    queryKey: ["/api/social-accounts"],
  });

  // AI content generation mutation
  const generateContentMutation = useMutation({
    mutationFn: async (params: {
      topic: string;
      platforms: string[];
      tone: string;
      contentType: string;
    }) => {
      const response = await fetch("/api/ai/generate-content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(params),
      });
      if (!response.ok) throw new Error("Failed to generate content");
      return response.json();
    },
    onSuccess: (data) => {
      setContent(data.content);
      if (data.hashtags) {
        setHashtags(data.hashtags);
      }
      toast({
        title: "Content Generated!",
        description: "AI has created content based on your inputs.",
      });
    },
    onError: () => {
      toast({
        title: "Generation Failed",
        description: "Unable to generate content. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Save post mutation
  const savePostMutation = useMutation({
    mutationFn: async (postData: any) => {
      const response = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(postData),
      });
      if (!response.ok) throw new Error("Failed to save post");
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Post Saved!",
        description: "Your content has been saved as a draft.",
      });
      // Reset form
      setContent("");
      setTopic("");
      setSelectedPlatforms([]);
      setContentType("");
      setTone("");
      setHashtags([]);
      setScheduledAt("");
    },
    onError: () => {
      toast({
        title: "Save Failed",
        description: "Unable to save your post. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Publish post mutation
  const publishPostMutation = useMutation({
    mutationFn: async (postData: any) => {
      const response = await fetch("/api/posts/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(postData),
      });
      if (!response.ok) throw new Error("Failed to publish post");
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Post Published!",
        description: "Your content has been published to selected platforms.",
      });
      // Reset form
      setContent("");
      setTopic("");
      setSelectedPlatforms([]);
      setContentType("");
      setTone("");
      setHashtags([]);
      setScheduledAt("");
    },
    onError: () => {
      toast({
        title: "Publish Failed",
        description: "Unable to publish your post. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleGenerateContent = () => {
    if (!topic || selectedPlatforms.length === 0 || !tone || !contentType) {
      toast({
        title: "Missing Information",
        description: "Please fill in topic, platforms, tone, and content type.",
        variant: "destructive",
      });
      return;
    }

    generateContentMutation.mutate({
      topic,
      platforms: selectedPlatforms,
      tone,
      contentType,
    });
  };

  const handleAddHashtag = () => {
    if (newHashtag && !hashtags.includes(newHashtag)) {
      setHashtags([...hashtags, newHashtag]);
      setNewHashtag("");
    }
  };

  const handleRemoveHashtag = (hashtag: string) => {
    setHashtags(hashtags.filter((h) => h !== hashtag));
  };

  const handleTogglePlatform = (platformId: string) => {
    setSelectedPlatforms((prev) =>
      prev.includes(platformId)
        ? prev.filter((p) => p !== platformId)
        : [...prev, platformId]
    );
  };

  const handleSavePost = () => {
    if (!content) {
      toast({
        title: "Missing Content",
        description: "Please write or generate some content first.",
        variant: "destructive",
      });
      return;
    }

    const postData = {
      content,
      platforms: selectedPlatforms,
      hashtags,
      contentType,
      tone,
      status: "draft",
      scheduledAt: scheduledAt || null,
    };

    savePostMutation.mutate(postData);
  };

  const handlePublishPost = () => {
    if (!content || selectedPlatforms.length === 0) {
      toast({
        title: "Missing Information",
        description: "Please add content and select at least one platform.",
        variant: "destructive",
      });
      return;
    }

    const postData = {
      content,
      platforms: selectedPlatforms,
      hashtags,
      contentType,
      tone,
      status: scheduledAt ? "scheduled" : "published",
      scheduledAt: scheduledAt || null,
    };

    publishPostMutation.mutate(postData);
  };

  return (
    <div className="flex h-screen bg-background">
      {!isMobile && <Sidebar />}

      <div className="flex-1 flex flex-col overflow-hidden">
        <header
          className={`bg-card shadow-sm border-b border-border px-6 py-4 ${isMobile ? "pt-16" : ""}`}
        >
          <div>
            <h1
              className={`font-display font-bold text-foreground ${isMobile ? "text-xl" : "text-2xl"}`}
            >
              Content Strategy & Composer
            </h1>
            <p
              className={`text-muted-foreground ${isMobile ? "text-sm" : "text-base"}`}
            >
              Create, optimize, and publish your social media content with AI
              assistance
            </p>
          </div>
        </header>

        <main
          className={`flex-1 overflow-y-auto p-6 ${isMobile ? "pb-20" : ""}`}
        >
          <div className={`mx-auto max-w-4xl space-y-6`}>
            {/* AI Content Generation Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-yellow-500" />
                  AI Content Generation
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="topic">Content Topic</Label>
                    <Input
                      id="topic"
                      placeholder="e.g., new product launch, industry insights"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="content-type">Content Type</Label>
                    <Select value={contentType} onValueChange={setContentType}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select content type" />
                      </SelectTrigger>
                      <SelectContent>
                        {CONTENT_TYPES.map((type) => (
                          <SelectItem key={type.id} value={type.id}>
                            <div>
                              <div className="font-medium">{type.name}</div>
                              <div className="text-xs text-muted-foreground">
                                {type.description}
                              </div>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tone">Tone</Label>
                    <Select value={tone} onValueChange={setTone}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select tone" />
                      </SelectTrigger>
                      <SelectContent>
                        {TONES.map((t) => (
                          <SelectItem key={t.id} value={t.id}>
                            <div>
                              <div className="font-medium">{t.name}</div>
                              <div className="text-xs text-muted-foreground">
                                {t.description}
                              </div>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Target Platforms</Label>
                    <div className="flex flex-wrap gap-2">
                      {PLATFORMS.map((platform) => {
                        const Icon = platform.icon;
                        const isSelected = selectedPlatforms.includes(
                          platform.id
                        );
                        return (
                          <Button
                            key={platform.id}
                            variant={isSelected ? "default" : "outline"}
                            size="sm"
                            onClick={() => handleTogglePlatform(platform.id)}
                            className="flex items-center gap-2"
                          >
                            <Icon
                              className="h-4 w-4"
                              style={{
                                color: isSelected ? "white" : platform.color,
                              }}
                            />
                            {platform.name}
                          </Button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <Button
                  onClick={handleGenerateContent}
                  disabled={generateContentMutation.isPending}
                  className="w-full"
                >
                  {generateContentMutation.isPending ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                      Generating Content...
                    </>
                  ) : (
                    <>
                      <Wand2 className="h-4 w-4 mr-2" />
                      Generate AI Content
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Content Editor */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Content Editor
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="content">Content</Label>
                  <Textarea
                    id="content"
                    placeholder="Write your social media content here, or use AI to generate it..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows={8}
                    className="resize-none"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>{content.length} characters</span>
                    <span>Recommended: 125-280 characters</span>
                  </div>
                </div>

                {/* Hashtags */}
                <div className="space-y-2">
                  <Label htmlFor="hashtags">Hashtags</Label>
                  <div className="flex gap-2">
                    <Input
                      id="hashtags"
                      placeholder="Add hashtag (without #)"
                      value={newHashtag}
                      onChange={(e) => setNewHashtag(e.target.value)}
                      onKeyPress={(e) =>
                        e.key === "Enter" && handleAddHashtag()
                      }
                    />
                    <Button
                      onClick={handleAddHashtag}
                      size="icon"
                      variant="outline"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  {hashtags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {hashtags.map((hashtag) => (
                        <Badge
                          key={hashtag}
                          variant="secondary"
                          className="flex items-center gap-1"
                        >
                          <Hash className="h-3 w-3" />
                          {hashtag}
                          <Button
                            size="icon"
                            variant="ghost"
                            className="h-4 w-4 p-0"
                            onClick={() => handleRemoveHashtag(hashtag)}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>

                {/* Scheduling */}
                <div className="space-y-2">
                  <Label htmlFor="schedule">Schedule Post (Optional)</Label>
                  <Input
                    id="schedule"
                    type="datetime-local"
                    value={scheduledAt}
                    onChange={(e) => setScheduledAt(e.target.value)}
                    min={new Date().toISOString().slice(0, 16)}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Preview Section */}
            {content && (
              <Card>
                <CardHeader>
                  <CardTitle>Preview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted p-4 rounded-lg">
                    <p className="whitespace-pre-wrap">{content}</p>
                    {hashtags.length > 0 && (
                      <div className="mt-2 text-blue-600">
                        {hashtags.map((tag) => `#${tag}`).join(" ")}
                      </div>
                    )}
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                    <Target className="h-4 w-4" />
                    Publishing to:{" "}
                    {selectedPlatforms.length > 0
                      ? selectedPlatforms.join(", ")
                      : "No platforms selected"}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button
                onClick={handleSavePost}
                disabled={savePostMutation.isPending}
                variant="outline"
                className="flex-1"
              >
                {savePostMutation.isPending ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current mr-2" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4 mr-2" />
                    Save Draft
                  </>
                )}
              </Button>

              <Button
                onClick={handlePublishPost}
                disabled={publishPostMutation.isPending}
                className="flex-1"
              >
                {publishPostMutation.isPending ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    Publishing...
                  </>
                ) : scheduledAt ? (
                  <>
                    <Calendar className="h-4 w-4 mr-2" />
                    Schedule Post
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    Publish Now
                  </>
                )}
              </Button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

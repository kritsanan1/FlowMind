
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, User, Target, Rocket } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface OnboardingData {
  displayName: string;
  bio: string;
  businessType: string;
  goals: string[];
  preferredPlatforms: string[];
}

const BUSINESS_TYPES = [
  "Personal Brand",
  "Small Business",
  "E-commerce",
  "Agency",
  "Non-profit",
  "Enterprise"
];

const GOALS = [
  "Increase Brand Awareness",
  "Drive Website Traffic",
  "Generate Leads",
  "Boost Sales",
  "Engage Community",
  "Build Authority"
];

const PLATFORMS = [
  "Facebook",
  "Instagram", 
  "Twitter/X",
  "LinkedIn",
  "TikTok",
  "YouTube",
  "Pinterest"
];

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<OnboardingData>({
    displayName: "",
    bio: "",
    businessType: "",
    goals: [],
    preferredPlatforms: []
  });
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const completeOnboarding = useMutation({
    mutationFn: async (onboardingData: OnboardingData) => {
      const response = await apiRequest("POST", "/api/onboarding/complete", onboardingData);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Welcome to 1FLOW.CSM!",
        description: "Your profile has been set up successfully."
      });
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
      window.location.href = "/";
    },
    onError: (error) => {
      toast({
        title: "Setup Error",
        description: "Failed to complete onboarding. Please try again.",
        variant: "destructive"
      });
    }
  });

  const handleArrayToggle = (array: string[], value: string, setter: (arr: string[]) => void) => {
    if (array.includes(value)) {
      setter(array.filter(item => item !== value));
    } else {
      setter([...array, value]);
    }
  };

  const canProceed = () => {
    switch (step) {
      case 1: return data.displayName.trim().length > 0;
      case 2: return data.businessType.length > 0;
      case 3: return data.goals.length > 0;
      case 4: return data.preferredPlatforms.length > 0;
      default: return false;
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <Card>
            <CardHeader className="text-center">
              <User className="h-12 w-12 mx-auto mb-4 text-blue-600" />
              <CardTitle>Welcome! Let's get to know you</CardTitle>
              <CardDescription>Tell us a bit about yourself to personalize your experience</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="displayName">Display Name</Label>
                <Input
                  id="displayName"
                  value={data.displayName}
                  onChange={(e) => setData({...data, displayName: e.target.value})}
                  placeholder="How should we address you?"
                />
              </div>
              <div>
                <Label htmlFor="bio">Bio (Optional)</Label>
                <Textarea
                  id="bio"
                  value={data.bio}
                  onChange={(e) => setData({...data, bio: e.target.value})}
                  placeholder="Tell us about yourself or your business..."
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        );

      case 2:
        return (
          <Card>
            <CardHeader className="text-center">
              <Target className="h-12 w-12 mx-auto mb-4 text-green-600" />
              <CardTitle>What type of business are you?</CardTitle>
              <CardDescription>This helps us tailor content suggestions for you</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {BUSINESS_TYPES.map((type) => (
                  <Button
                    key={type}
                    variant={data.businessType === type ? "default" : "outline"}
                    className="h-auto p-4"
                    onClick={() => setData({...data, businessType: type})}
                  >
                    {type}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        );

      case 3:
        return (
          <Card>
            <CardHeader className="text-center">
              <Target className="h-12 w-12 mx-auto mb-4 text-purple-600" />
              <CardTitle>What are your main goals?</CardTitle>
              <CardDescription>Select all that apply - this helps our AI create better content</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {GOALS.map((goal) => (
                  <Button
                    key={goal}
                    variant={data.goals.includes(goal) ? "default" : "outline"}
                    className="h-auto p-4 text-left justify-start"
                    onClick={() => handleArrayToggle(data.goals, goal, (goals) => setData({...data, goals}))}
                  >
                    {data.goals.includes(goal) && <CheckCircle className="h-4 w-4 mr-2" />}
                    {goal}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        );

      case 4:
        return (
          <Card>
            <CardHeader className="text-center">
              <Rocket className="h-12 w-12 mx-auto mb-4 text-orange-600" />
              <CardTitle>Which platforms matter most to you?</CardTitle>
              <CardDescription>We'll prioritize these in your content suggestions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {PLATFORMS.map((platform) => (
                  <Button
                    key={platform}
                    variant={data.preferredPlatforms.includes(platform) ? "default" : "outline"}
                    className="h-auto p-4"
                    onClick={() => handleArrayToggle(data.preferredPlatforms, platform, (platforms) => setData({...data, preferredPlatforms}))}
                  >
                    {data.preferredPlatforms.includes(platform) && <CheckCircle className="h-4 w-4 mr-2" />}
                    {platform}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="mb-8">
          <Progress value={(step / 4) * 100} className="mb-4" />
          <p className="text-center text-sm text-gray-600">Step {step} of 4</p>
        </div>

        {renderStep()}

        <div className="flex justify-between mt-6">
          <Button
            variant="outline"
            onClick={() => setStep(step - 1)}
            disabled={step === 1}
          >
            Previous
          </Button>
          
          {step < 4 ? (
            <Button
              onClick={() => setStep(step + 1)}
              disabled={!canProceed()}
            >
              Next
            </Button>
          ) : (
            <Button
              onClick={() => completeOnboarding.mutate(data)}
              disabled={!canProceed() || completeOnboarding.isPending}
            >
              {completeOnboarding.isPending ? "Setting up..." : "Complete Setup"}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

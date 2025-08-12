import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { Plus, MoreHorizontal } from "lucide-react";
import { SiFacebook, SiInstagram, SiLinkedin, SiX, SiYoutube, SiTiktok } from "react-icons/si";

const platformIcons = {
  facebook: SiFacebook,
  instagram: SiInstagram,
  linkedin: SiLinkedin,
  twitter: SiX,
  x: SiX,
  youtube: SiYoutube,
  tiktok: SiTiktok,
};

const platformColors = {
  facebook: "bg-blue-500",
  instagram: "bg-gradient-to-br from-purple-500 to-pink-500",
  linkedin: "bg-blue-600",
  twitter: "bg-black",
  x: "bg-black",
};

export function ConnectedAccounts() {
  const { data: accounts, isLoading } = useQuery({
    queryKey: ["/api/social-accounts"],
  });

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="animate-pulse space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-muted rounded-lg"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-muted rounded w-1/3"></div>
                  <div className="h-3 bg-muted rounded w-1/4"></div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Connected Accounts</CardTitle>
          <Button variant="outline" size="sm" className="gap-2">
            <Plus className="w-4 h-4" />
            Add Account
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {accounts?.length > 0 ? (
          accounts.map((account: any) => {
            const IconComponent = platformIcons[account.platform as keyof typeof platformIcons];
            const colorClass = platformColors[account.platform as keyof typeof platformColors];

            return (
              <div key={account.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${colorClass}`}>
                    {IconComponent ? (
                      <IconComponent className="w-5 h-5 text-white" />
                    ) : (
                      <span className="text-white text-sm font-semibold">
                        {account.platform[0].toUpperCase()}
                      </span>
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{account.accountName}</p>
                    <p className="text-sm text-muted-foreground">
                      {account.followerCount ? `${account.followerCount.toLocaleString()} followers` : account.accountHandle}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Badge variant={account.isActive ? "default" : "secondary"}>
                    {account.isActive ? "Active" : "Inactive"}
                  </Badge>
                  <Button variant="ghost" size="sm">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center py-8">
            <p className="text-muted-foreground mb-4">No social accounts connected yet.</p>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Connect Your First Account
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
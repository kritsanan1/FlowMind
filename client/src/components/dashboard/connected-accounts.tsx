import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { useIsMobile } from "@/hooks/use-mobile";
import { Plus, ExternalLink, Settings, Trash2 } from "lucide-react";
import {
  SiFacebook,
  SiInstagram,
  SiLinkedin,
  SiYoutube,
  SiTiktok,
  SiPinterest,
  SiTwitter
} from 'react-icons/si';
import { X } from 'lucide-react';

const platformIcons = {
  facebook: SiFacebook,
  instagram: SiInstagram,
  linkedin: SiLinkedin,
  twitter: SiTwitter,
  youtube: SiYoutube,
  tiktok: SiTiktok,
  pinterest: SiPinterest,
};

const platformColors = {
  facebook: '#1877F2',
  instagram: '#E4405F',
  linkedin: '#0A66C2',
  twitter: '#1DA1F2',
  youtube: '#FF0000',
  tiktok: '#000000',
  pinterest: '#BD081C',
};

export function ConnectedAccounts() {
  const isMobile = useIsMobile();

  const { data: accounts, isLoading } = useQuery({
    queryKey: ["/api/social-accounts"],
  });

  const handleConnectAccount = () => {
    // Navigate to accounts page for full connection wizard
    window.location.href = '/accounts';
  };

  const handleAccountAction = (accountId: string, action: 'settings' | 'disconnect') => {
    // Handle account-specific actions
    console.log(`${action} account:`, accountId);
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className={isMobile ? 'text-base' : 'text-lg'}>Connected Accounts</CardTitle>
          <CardDescription className={isMobile ? 'text-xs' : 'text-sm'}>
            Manage your social media connections
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center space-x-3 p-3 border rounded-lg animate-pulse">
                <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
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
        <CardTitle className={`flex items-center justify-between ${isMobile ? 'text-base' : 'text-lg'}`}>
          Connected Accounts
          {!isMobile && (
            <Button variant="ghost" size="sm" onClick={handleConnectAccount}>
              <Plus className="w-4 h-4" />
            </Button>
          )}
        </CardTitle>
        <CardDescription className={isMobile ? 'text-xs' : 'text-sm'}>
          Manage your social media connections
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {accounts && accounts.length > 0 ? (
          accounts.map((account: any) => {
            const IconComponent = platformIcons[account.platform as keyof typeof platformIcons];
            const platformColor = platformColors[account.platform as keyof typeof platformColors];

            return (
              <div
                key={account.id}
                className={`flex items-center justify-between p-3 border rounded-lg hover:bg-accent/50 transition-colors ${isMobile ? 'touch-target' : ''}`}
              >
                <div className="flex items-center space-x-3 min-w-0 flex-1">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white"
                    style={{ backgroundColor: platformColor }}
                  >
                    {IconComponent ? (
                      <IconComponent className="w-5 h-5" />
                    ) : (
                      <span className="text-sm font-medium">
                        {account.platform[0].toUpperCase()}
                      </span>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className={`font-medium truncate ${isMobile ? 'text-sm' : 'text-base'}`}>
                      {account.username || account.email}
                    </p>
                    <p className={`text-muted-foreground capitalize ${isMobile ? 'text-xs' : 'text-sm'}`}>
                      {account.platform}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Badge
                    variant={account.status === 'connected' ? 'default' : 'destructive'}
                    className={isMobile ? 'text-xs px-2 py-1' : ''}
                  >
                    {account.status}
                  </Badge>

                  {!isMobile && (
                    <div className="flex gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleAccountAction(account.id, 'settings')}
                        className="h-8 w-8 p-0"
                      >
                        <Settings className="w-3 h-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleAccountAction(account.id, 'disconnect')}
                        className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center py-8 space-y-3">
            <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto">
              <Plus className="w-6 h-6 text-muted-foreground" />
            </div>
            <div>
              <p className={`font-medium ${isMobile ? 'text-sm' : 'text-base'}`}>
                No accounts connected
              </p>
              <p className={`text-muted-foreground ${isMobile ? 'text-xs' : 'text-sm'}`}>
                Connect your first social media account to get started
              </p>
            </div>
          </div>
        )}

        <Button
          className={`w-full ${isMobile ? 'touch-target text-sm' : ''}`}
          variant="outline"
          onClick={handleConnectAccount}
        >
          <Plus className="w-4 h-4 mr-2" />
          Connect Account
        </Button>
      </CardContent>
    </Card>
  );
}
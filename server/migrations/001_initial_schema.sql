
-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE social_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_suggestions ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_strategies ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users table
CREATE POLICY "Users can view own profile" ON users FOR SELECT USING (id = auth.uid()::text);
CREATE POLICY "Users can update own profile" ON users FOR UPDATE USING (id = auth.uid()::text);

-- RLS Policies for social_accounts table
CREATE POLICY "Users can view own social accounts" ON social_accounts FOR SELECT USING (user_id = auth.uid()::text);
CREATE POLICY "Users can manage own social accounts" ON social_accounts FOR ALL USING (user_id = auth.uid()::text);

-- RLS Policies for posts table
CREATE POLICY "Users can view own posts" ON posts FOR SELECT USING (user_id = auth.uid()::text);
CREATE POLICY "Users can manage own posts" ON posts FOR ALL USING (user_id = auth.uid()::text);

-- RLS Policies for campaigns table
CREATE POLICY "Users can view own campaigns" ON campaigns FOR SELECT USING (user_id = auth.uid()::text);
CREATE POLICY "Users can manage own campaigns" ON campaigns FOR ALL USING (user_id = auth.uid()::text);

-- RLS Policies for content_strategies table
CREATE POLICY "Users can view own content strategies" ON content_strategies FOR SELECT USING (user_id = auth.uid()::text);
CREATE POLICY "Users can manage own content strategies" ON content_strategies FOR ALL USING (user_id = auth.uid()::text);

-- RLS Policies for content_suggestions table
CREATE POLICY "Users can view own content suggestions" ON content_suggestions FOR SELECT USING (user_id = auth.uid()::text);
CREATE POLICY "Users can manage own content suggestions" ON content_suggestions FOR ALL USING (user_id = auth.uid()::text);

-- RLS Policies for analytics table
CREATE POLICY "Users can view own analytics" ON analytics FOR SELECT USING (user_id = auth.uid()::text);
CREATE POLICY "Users can manage own analytics" ON analytics FOR ALL USING (user_id = auth.uid()::text);

-- RLS Policies for user_sessions table
CREATE POLICY "Users can view own sessions" ON user_sessions FOR SELECT USING (user_id = auth.uid()::text);

-- Audit logs are append-only and readable by users for their own data
CREATE POLICY "Users can view own audit logs" ON audit_logs FOR SELECT USING (user_id = auth.uid()::text);

-- Create indexes for performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_subscription_tier ON users(subscription_tier);
CREATE INDEX idx_social_accounts_user_id ON social_accounts(user_id);
CREATE INDEX idx_social_accounts_platform ON social_accounts(platform);
CREATE INDEX idx_posts_user_id ON posts(user_id);
CREATE INDEX idx_posts_status ON posts(status);
CREATE INDEX idx_posts_scheduled_at ON posts(scheduled_at);
CREATE INDEX idx_campaigns_user_id ON campaigns(user_id);
CREATE INDEX idx_campaigns_status ON campaigns(status);
CREATE INDEX idx_content_strategies_user_id ON content_strategies(user_id);
CREATE INDEX idx_content_strategies_campaign_id ON content_strategies(campaign_id);
CREATE INDEX idx_analytics_user_id ON analytics(user_id);
CREATE INDEX idx_analytics_date ON analytics(date);
CREATE INDEX idx_user_sessions_user_id ON user_sessions(user_id);
CREATE INDEX idx_audit_logs_user_id ON audit_logs(user_id);
CREATE INDEX idx_audit_logs_action ON audit_logs(action);
CREATE INDEX idx_audit_logs_created_at ON audit_logs(created_at);

-- Create functions for automatic timestamp updates
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at columns
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_posts_updated_at BEFORE UPDATE ON posts FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_campaigns_updated_at BEFORE UPDATE ON campaigns FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_content_strategies_updated_at BEFORE UPDATE ON content_strategies FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_subscription_plans_updated_at BEFORE UPDATE ON subscription_plans FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

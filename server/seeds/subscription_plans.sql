
-- Insert subscription plans
INSERT INTO subscription_plans (id, name, description, price, interval, monthly_posts, ai_credits, max_accounts, features, sort_order) VALUES
('starter', 'Starter', 'Perfect for individuals and small businesses getting started with social media management', 999, 'month', 50, 100, 3, 
 '["50 posts per month", "100 AI credits", "3 social accounts", "Basic analytics", "Email support"]', 1),

('professional', 'Professional', 'Ideal for growing businesses and marketing professionals', 2999, 'month', 500, 1000, 10,
 '["500 posts per month", "1,000 AI credits", "10 social accounts", "Advanced analytics", "Priority support", "Content scheduling", "Team collaboration"]', 2),

('enterprise', 'Enterprise', 'Comprehensive solution for large organizations', 9999, 'month', 2000, 5000, -1,
 '["2,000 posts per month", "5,000 AI credits", "Unlimited social accounts", "White-label options", "24/7 phone support", "Custom integrations", "Advanced reporting", "API access"]', 3),

('agency', 'Agency', 'Complete multi-client management for digital agencies', 19999, 'month', -1, -1, -1,
 '["Unlimited posts", "Unlimited AI credits", "Unlimited social accounts", "Multi-client management", "Dedicated account manager", "Custom branding", "White-label portal", "Revenue sharing"]', 4);

-- Insert annual plans with discount
INSERT INTO subscription_plans (id, name, description, price, interval, monthly_posts, ai_credits, max_accounts, features, sort_order) VALUES
('starter_annual', 'Starter Annual', 'Starter plan with annual billing (2 months free)', 9990, 'year', 50, 100, 3, 
 '["50 posts per month", "100 AI credits", "3 social accounts", "Basic analytics", "Email support", "2 months free"]', 5),

('professional_annual', 'Professional Annual', 'Professional plan with annual billing (2 months free)', 29990, 'year', 500, 1000, 10,
 '["500 posts per month", "1,000 AI credits", "10 social accounts", "Advanced analytics", "Priority support", "Content scheduling", "Team collaboration", "2 months free"]', 6),

('enterprise_annual', 'Enterprise Annual', 'Enterprise plan with annual billing (2 months free)', 99990, 'year', 2000, 5000, -1,
 '["2,000 posts per month", "5,000 AI credits", "Unlimited social accounts", "White-label options", "24/7 phone support", "Custom integrations", "Advanced reporting", "API access", "2 months free"]', 7),

('agency_annual', 'Agency Annual', 'Agency plan with annual billing (2 months free)', 199990, 'year', -1, -1, -1,
 '["Unlimited posts", "Unlimited AI credits", "Unlimited social accounts", "Multi-client management", "Dedicated account manager", "Custom branding", "White-label portal", "Revenue sharing", "2 months free"]', 8);

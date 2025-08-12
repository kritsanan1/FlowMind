
import { render, screen, waitFor } from '@/test-utils';
import { ConnectedAccounts } from '../connected-accounts';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// Mock the API call
const mockSocialAccounts = [
  {
    id: '1',
    platform: 'facebook',
    username: 'testuser',
    isActive: true,
    connectedAt: new Date().toISOString()
  },
  {
    id: '2',
    platform: 'twitter',
    username: 'testuser2',
    isActive: false,
    connectedAt: new Date().toISOString()
  }
];

global.fetch = jest.fn(() =>
  Promise.resolve({
    ok: true,
    json: () => Promise.resolve(mockSocialAccounts),
  })
) as jest.Mock;

describe('ConnectedAccounts Integration', () => {
  let queryClient: QueryClient;

  beforeEach(() => {
    queryClient = new QueryClient({
      defaultOptions: {
        queries: { retry: false },
      },
    });
    (global.fetch as jest.Mock).mockClear();
  });

  it('fetches and displays social accounts', async () => {
    render(
      <QueryClientProvider client={queryClient}>
        <ConnectedAccounts />
      </QueryClientProvider>
    );

    await waitFor(() => {
      expect(screen.getByText('testuser')).toBeInTheDocument();
      expect(screen.getByText('testuser2')).toBeInTheDocument();
    });

    expect(global.fetch).toHaveBeenCalledWith('/api/social-accounts');
  });

  it('handles API error gracefully', async () => {
    (global.fetch as jest.Mock).mockRejectedValueOnce(new Error('API Error'));

    render(
      <QueryClientProvider client={queryClient}>
        <ConnectedAccounts />
      </QueryClientProvider>
    );

    await waitFor(() => {
      expect(screen.getByText(/failed to load/i)).toBeInTheDocument();
    });
  });
});


import { render, screen } from '@/test-utils';
import { StatsCard } from '../stats-card';

describe('StatsCard', () => {
  it('renders with correct title and value', () => {
    render(
      <StatsCard
        title="Total Posts"
        value="150"
        change="+12%"
        changeType="positive"
      />
    );

    expect(screen.getByText('Total Posts')).toBeInTheDocument();
    expect(screen.getByText('150')).toBeInTheDocument();
    expect(screen.getByText('+12%')).toBeInTheDocument();
  });

  it('displays negative change correctly', () => {
    render(
      <StatsCard
        title="Engagement Rate"
        value="2.5%"
        change="-5%"
        changeType="negative"
      />
    );

    const changeElement = screen.getByText('-5%');
    expect(changeElement).toBeInTheDocument();
    expect(changeElement).toHaveClass('text-red-600');
  });

  it('displays positive change correctly', () => {
    render(
      <StatsCard
        title="Followers"
        value="1,250"
        change="+25"
        changeType="positive"
      />
    );

    const changeElement = screen.getByText('+25');
    expect(changeElement).toBeInTheDocument();
    expect(changeElement).toHaveClass('text-green-600');
  });
});

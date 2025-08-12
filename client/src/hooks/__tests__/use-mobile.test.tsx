
import { renderHook } from '@testing-library/react';
import { useMobile } from '../use-mobile';

describe('useMobile', () => {
  beforeEach(() => {
    // Reset the mock before each test
    (window.matchMedia as jest.Mock).mockClear();
  });

  it('returns true for mobile screen sizes', () => {
    (window.matchMedia as jest.Mock).mockImplementation(query => ({
      matches: query === '(max-width: 768px)',
      media: query,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    }));

    const { result } = renderHook(() => useMobile());
    expect(result.current).toBe(true);
  });

  it('returns false for desktop screen sizes', () => {
    (window.matchMedia as jest.Mock).mockImplementation(query => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    }));

    const { result } = renderHook(() => useMobile());
    expect(result.current).toBe(false);
  });
});

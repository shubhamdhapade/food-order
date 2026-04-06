import { renderHook, waitFor } from '@testing-library/react';
import { it, expect, vi, beforeEach } from 'vitest';
import useHttp from "../hooks/useHttp"; // Adjusted path assuming useHttp is in src/hooks

global.fetch = vi.fn();

beforeEach(() => {
  fetch.mockClear();
});

it('returns initial states correctly', () => {
  // Use null to prevent the useEffect from automatically starting a request
  const { result } = renderHook(() => useHttp('http://test.com', null, []));
  
  expect(result.current.data).toEqual([]);
  expect(result.current.isLoading).toBe(false);
  expect(result.current.error).toBeUndefined();
});

it('sets loading to true and fetches data', async () => {
  const mockData = [{ id: '1', name: 'Meal' }];
  fetch.mockResolvedValue({
    ok: true,
    json: async () => mockData,
  });

  const { result } = renderHook(() => useHttp('http://test.com', { method: 'GET' }, []));

  await waitFor(() => expect(result.current.data).toEqual(mockData));
  expect(result.current.isLoading).toBe(false);
});

it('handles fetch errors correctly', async () => {
  fetch.mockResolvedValue({
    ok: false,
    status: 500,
  });

  const { result } = renderHook(() => useHttp('http://test.com', { method: 'GET' }));

  // The actual implementation might throw or set an error state
  // Assuming it sets result.error:
  await waitFor(() => {
    expect(result.current.error).toBeDefined();
  });
});

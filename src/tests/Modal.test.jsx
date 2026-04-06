import { render, screen, cleanup, act } from '@testing-library/react';
import { it, expect, beforeEach, afterEach, vi } from 'vitest';
import Modal from '../utils/commonComponents/Modal';

beforeEach(() => {
  vi.useFakeTimers();
  if (!document.getElementById('root-modal')) {
    const modalRoot = document.createElement('div');
    modalRoot.setAttribute('id', 'root-modal');
    document.body.appendChild(modalRoot);
  }
});

afterEach(() => {
  vi.clearAllTimers();
  vi.useRealTimers();
  cleanup();
});

it('shows children when open=true', async () => {
  const showModalSpy = vi.spyOn(HTMLDialogElement.prototype, 'showModal');
  render(<Modal open={true}><div>Content</div></Modal>);

  // React 18 effects are deferred; advance timers within act to flush them
  await act(async () => {
    vi.advanceTimersByTime(100);
  });

  expect(showModalSpy).toHaveBeenCalled();
  expect(screen.getByText('Content')).toBeInTheDocument();
  showModalSpy.mockRestore();
});

it('does not show children when open=false', () => {
  render(<Modal open={false}><div>Hidden</div></Modal>);
  expect(screen.queryByText('Hidden')).toBeNull();
});

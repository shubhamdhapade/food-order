import { it, vi, expect } from 'vitest';
import { showToasterMessage } from '../utils/commonComponents/Toaster';
import * as toastify from 'react-toastify';

it('calls toast with correct message and type', () => {
  // Spy on toast methods
  vi.spyOn(toastify.toast, 'success').mockReturnValue(null);
  showToasterMessage('Hello', 'success');
  expect(toastify.toast.success).toHaveBeenCalledWith('Hello', expect.any(Object));
});

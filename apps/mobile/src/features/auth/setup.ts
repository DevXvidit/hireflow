import { setAuthHandlers } from '@/lib/api-client';
import { queryClient } from '@/lib/query-client';

import { useAuthStore } from './store';

setAuthHandlers({
  getToken: () => useAuthStore.getState().token,
  onUnauthorized: () => {
    void useAuthStore.getState().signOut();
    queryClient.clear();
  },
});

import { createContext, useContext } from 'react';

export const PublicLayoutContext = createContext(null);

export function usePublicLayout() {
  return useContext(PublicLayoutContext);
}

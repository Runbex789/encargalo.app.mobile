import { create } from 'zustand';

interface AddressStore {
  showWelcomeDrawer: boolean;
  openWelcomeDrawer: () => void;
  closeWelcomeDrawer: () => void;
}

const useAddressStore = create<AddressStore>((set) => ({
  showWelcomeDrawer: false,
  openWelcomeDrawer: () => set({ showWelcomeDrawer: true }),
  closeWelcomeDrawer: () => set({ showWelcomeDrawer: false }),
}));

export default useAddressStore;

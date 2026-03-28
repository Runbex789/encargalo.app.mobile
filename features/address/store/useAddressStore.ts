import { create } from 'zustand';

import type { UserAddress } from '../types/address.types';

interface AddressStore {
  showWelcomeDrawer: boolean;
  openWelcomeDrawer: () => void;
  closeWelcomeDrawer: () => void;

  addresses: UserAddress[];
  setAddresses: (addresses: UserAddress[]) => void;

  selectedAddress: UserAddress | null;
  setSelectedAddress: (address: UserAddress) => void;
}

const useAddressStore = create<AddressStore>((set) => ({
  showWelcomeDrawer: false,
  openWelcomeDrawer: () => set({ showWelcomeDrawer: true }),
  closeWelcomeDrawer: () => set({ showWelcomeDrawer: false }),

  addresses: [],
  setAddresses: (addresses) => set({ addresses }),

  selectedAddress: null,
  setSelectedAddress: (address) => set({ selectedAddress: address }),
}));

export default useAddressStore;

import { useEffect } from 'react';

import { getUserAddresses } from '../services/addressService';
import useAddressStore from '../store/useAddressStore';
import { getSelectedAddress, saveSelectedAddress } from '../utils/addressStorage';

export function useHomeAddress() {
  const selectedAddress = useAddressStore((s) => s.selectedAddress);

  useEffect(() => {
    async function init() {
      try {
        const store = useAddressStore.getState();
        let addressList = store.addresses;

        if (addressList.length === 0) {
          addressList = await getUserAddresses();
          store.setAddresses(addressList);
        }

        if (addressList.length === 0) {
          store.openWelcomeDrawer();
          return;
        }

        if (store.selectedAddress !== null) return;

        const saved = await getSelectedAddress();
        const isValidFormat = saved !== null && 'alias' in saved;
        if (!isValidFormat) {
          await saveSelectedAddress(addressList[0]);
          store.setSelectedAddress(addressList[0]);
        } else {
          store.setSelectedAddress(saved);
        }
      } catch {
        // Silent: no bloquear la pantalla si falla la carga de direcciones
      }
    }
    init();
  }, []);

  return { selectedAddress };
}

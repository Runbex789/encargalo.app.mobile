import { useEffect, useState } from 'react';

import { getUserAddresses } from '../services/addressService';
import useAddressStore from '../store/useAddressStore';
import type { UserAddress } from '../types/address.types';
import { getSelectedAddress, saveSelectedAddress } from '../utils/addressStorage';

export function useHomeAddress() {
  const [selectedAddress, setSelectedAddress] = useState<UserAddress | null>(null);
  const openWelcomeDrawer = useAddressStore((s) => s.openWelcomeDrawer);

  useEffect(() => {
    async function init() {
      try {
        const addresses = await getUserAddresses();
        console.log('Direcciones del usuario:', JSON.stringify(addresses, null, 2));

        if (addresses.length === 0) {
          openWelcomeDrawer();
          return;
        }

        const saved = await getSelectedAddress();
        const isValidFormat = saved !== null && 'alias' in saved;
        if (!isValidFormat) {
          await saveSelectedAddress(addresses[0]);
          setSelectedAddress(addresses[0]);
        } else {
          setSelectedAddress(saved);
        }
      } catch {
        // Silent: no bloquear la pantalla si falla la carga de direcciones
      }
    }
    init();
  }, [openWelcomeDrawer]);

  return { selectedAddress };
}

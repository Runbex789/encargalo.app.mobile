import { useEffect, useState } from 'react';

import { getUserAddresses } from '../services/addressService';
import useAddressStore from '../store/useAddressStore';
import type { UserAddress } from '../types/address.types';
import { saveSelectedAddress } from '../utils/addressStorage';

export function useAddressDrawer() {
  const [isLoading, setIsLoading] = useState(false);

  const addresses = useAddressStore((s) => s.addresses);
  const setAddresses = useAddressStore((s) => s.setAddresses);
  const selectedAddress = useAddressStore((s) => s.selectedAddress);
  const setSelectedAddress = useAddressStore((s) => s.setSelectedAddress);

  useEffect(() => {
    if (addresses.length > 0) return;

    async function loadAddresses() {
      setIsLoading(true);
      try {
        const fetched = await getUserAddresses();
        setAddresses(fetched);
      } catch {
        // Silent: no bloquear el drawer si falla la carga
      } finally {
        setIsLoading(false);
      }
    }
    loadAddresses();
  }, []);

  async function selectAddress(item: UserAddress) {
    await saveSelectedAddress(item);
    setSelectedAddress(item);
  }

  function isSelected(item: UserAddress): boolean {
    return (
      item.address === selectedAddress?.address &&
      item.lat === selectedAddress?.lat &&
      item.long === selectedAddress?.long
    );
  }

  return { addresses, selectedAddress, isLoading, selectAddress, isSelected };
}

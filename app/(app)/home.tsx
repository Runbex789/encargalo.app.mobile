import { useState } from "react";
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";

import { useCurrentLocation } from "@/features/home/hooks/useCurrentLocation";
import { useHomeAddress } from "../../features/address/hooks/useHomeAddress";
import useAddressStore from "../../features/address/store/useAddressStore";
import { LocationEmptyState } from "../../features/app/components/LocationEmptyState";
import { HomeHeader } from "../../features/home/components/HomeHeader";
import { ShopsCarousel } from "../../features/home/components/ShopsCarousel";

export default function HomeScreen() {
  const { error: locationError } = useCurrentLocation();
  const [permissionGrantedOverride, setPermissionGrantedOverride] = useState(false);

  const { selectedAddress } = useHomeAddress();
  const [scrolled, setScrolled] = useState(false);
  const openDrawer = useAddressStore((s) => s.openWelcomeDrawer);

  function handleScroll(event: NativeSyntheticEvent<NativeScrollEvent>) {
    setScrolled(event.nativeEvent.contentOffset.y > 10);
  }

  return (
    <View style={styles.container}>
      <HomeHeader
        selectedAddress={selectedAddress}
        scrolled={scrolled}
        onOpenDrawer={openDrawer}
      />
      {locationError && !permissionGrantedOverride ? (
        <LocationEmptyState
          onPermissionGranted={() => setPermissionGrantedOverride(true)}
        />
      ) : (
        <ScrollView
          onScroll={handleScroll}
          scrollEventThrottle={16}
          contentContainerStyle={styles.content}
        >
          <ShopsCarousel />
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  content: {
    flexGrow: 1,
    padding: 16,
  },
});

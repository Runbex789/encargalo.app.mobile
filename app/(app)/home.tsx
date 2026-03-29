import { useState } from "react";
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";

import { useHomeAddress } from "../../features/address/hooks/useHomeAddress";
import useAddressStore from "../../features/address/store/useAddressStore";
import { HomeHeader } from "../../features/home/components/HomeHeader";

export default function HomeScreen() {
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
      <ScrollView
        onScroll={handleScroll}
        scrollEventThrottle={16}
        contentContainerStyle={styles.content}
      />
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

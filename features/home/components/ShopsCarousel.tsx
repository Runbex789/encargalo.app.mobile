import type { Href } from "expo-router";
import { router } from "expo-router";
import { ActivityIndicator, ScrollView, StyleSheet, View } from "react-native";
import { Text } from "react-native-paper";
import { useCurrentLocation } from "../hooks/useCurrentLocation";
import { useShops } from "../hooks/useShops";
import { ShopCard } from "./ShopCard";

export function ShopsCarousel() {
  const {
    lat,
    lon,
    loading: locationLoading,
    error: locationError,
  } = useCurrentLocation();
  const {
    shops,
    loading: shopsLoading,
    error: shopsError,
  } = useShops(lat, lon);

  const isLoading = locationLoading || shopsLoading;

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="small" color="#fc6b2b" />
      </View>
    );
  }

  if (shopsError) {
    return (
      <View style={styles.messageContainer}>
        <Text style={styles.messageText}>
          No pudimos cargar las tiendas, intenta de nuevo
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>¡Lo más cerca de Ti!</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {shops.map((shop) => (
          <ShopCard
            key={shop.id}
            shop={shop}
            onPress={() => router.push(`/(app)/${shop.tag}` as Href)}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 14,
    paddingHorizontal: 16,
  },
  scrollContent: {
    paddingLeft: 16,
    paddingRight: 8,
    gap: 12,
  },
  loadingContainer: {
    marginTop: 24,
    height: 180,
    alignItems: "center",
    justifyContent: "center",
  },
  messageContainer: {
    marginTop: 24,
    marginHorizontal: 16,
    paddingVertical: 20,
    paddingHorizontal: 16,
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    alignItems: "center",
  },
  messageText: {
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
  },
});

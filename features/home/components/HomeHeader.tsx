import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, TextInput, View } from "react-native";
import { Text } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import type { UserAddress } from "../../address/types/address.types";

interface Props {
  selectedAddress: UserAddress | null;
  scrolled: boolean;
  onOpenDrawer: () => void;
}

export function HomeHeader({ selectedAddress, scrolled, onOpenDrawer }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.wrapper,
        scrolled && styles.wrapperScrolled,
        { paddingTop: insets.top + 8 },
      ]}
    >
      {/* Zona dirección */}
      <Pressable
        onPress={onOpenDrawer}
        style={[
          styles.addressContainer,
          scrolled && styles.addressContainerScrolled,
        ]}
      >
        {selectedAddress ? (
          <>
            <Text style={styles.addressLine}>{selectedAddress.address}</Text>
            <View style={styles.labelRow}>
              <Text style={styles.labelText}>{selectedAddress.alias}</Text>
              <View style={styles.chevronCircle}>
                <Ionicons name="chevron-down" size={14} color="#111827" />
              </View>
            </View>
          </>
        ) : (
          <>
            <View style={styles.labelRow}>
              <Text style={styles.addressLine}>Mi direccion</Text>
              <Text style={styles.labelText}>Seleccionar dirección</Text>
              <View style={styles.chevronCircle}>
                <Ionicons name="chevron-down" size={14} color="#111827" />
              </View>
            </View>
          </>
        )}
      </Pressable>

      {/* Zona buscador */}
      <View style={styles.searchContainer}>
        <Ionicons
          name="search"
          size={18}
          color="#9CA3AF"
          style={styles.searchIcon}
        />
        <TextInput
          placeholder="¿Qué quieres hoy?"
          placeholderTextColor="#9CA3AF"
          style={styles.searchInput}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  wrapperScrolled: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  addressContainer: {
    paddingVertical: 8,
    paddingHorizontal: 4,
    marginTop: 20,
  },
  addressContainerScrolled: {
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 4,
  },
  addressLine: {
    fontSize: 12,
    color: "#6B7280",
    marginBottom: 2,
  },
  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  labelText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#111827",
  },
  chevronCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#E5E7EB",
    alignItems: "center",
    justifyContent: "center",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#F3F4F6",
    borderWidth: 2,
    borderRadius: 26,
    paddingHorizontal: 14,
    paddingVertical: 15,
    marginTop: 8,
    boxShadow: "0px 4px 14px #e9ebf0",
  },
  searchIcon: {
    marginRight: 8,
    color: "#000",
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: "#111827",
    padding: 0,
  },
});

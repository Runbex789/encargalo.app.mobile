import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import {
  ActivityIndicator,
  Animated,
  Dimensions,
  Easing,
  FlatList,
  Pressable,
  StyleSheet,
  View,
} from "react-native";
import { Text } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useEffect, useRef } from "react";

import { ROUTES } from "../constants/routes";

import { useAddressDrawer } from "../features/address/hooks/useAddressDrawer";
import type { UserAddress } from "../features/address/types/address.types";
import { Button } from "./ui/Button";

const screenHeight = Dimensions.get("window").height;

interface Props {
  onClose: () => void;
}

export function AddressDrawer({ onClose }: Props) {
  const insets = useSafeAreaInsets();
  const { addresses, isLoading, selectAddress, isSelected } =
    useAddressDrawer();
  const translateY = useRef(new Animated.Value(screenHeight)).current;

  useEffect(() => {
    Animated.timing(translateY, {
      toValue: 0,
      duration: 300,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [translateY]);

  function closeDrawer() {
    Animated.timing(translateY, {
      toValue: screenHeight,
      duration: 250,
      easing: Easing.in(Easing.cubic),
      useNativeDriver: true,
    }).start(() => onClose());
  }

  async function handleSelect(item: UserAddress) {
    await selectAddress(item);
    closeDrawer();
  }

  return (
    <Animated.View style={[styles.overlay, { transform: [{ translateY }] }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <Text style={styles.title}>Mis direcciones</Text>
        <Pressable onPress={closeDrawer} style={styles.closeButton}>
          <Ionicons name="close" size={24} color="#111827" />
        </Pressable>
      </View>

      {/* Body */}
      <View style={styles.body}>
        {isLoading ? (
          <View style={styles.centered}>
            <ActivityIndicator size="large" color="#fc6b2b" />
          </View>
        ) : (
          <FlatList
            data={addresses}
            keyExtractor={(item, index) => `${item.address}-${index}`}
            contentContainerStyle={styles.list}
            renderItem={({ item }) => (
              <Pressable
                style={[styles.item, isSelected(item) && styles.itemSelected]}
                onPress={() => handleSelect(item)}
              >
                <View style={styles.itemContent}>
                  <Text style={styles.itemAlias}>{item.alias}</Text>
                  <Text style={styles.itemAddress}>{item.address}</Text>
                </View>
                <Ionicons
                  name="ellipsis-horizontal"
                  size={20}
                  color="#6B7280"
                />
              </Pressable>
            )}
          />
        )}
      </View>

      {/* Footer */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
        <Button
          label="Agregar nueva dirección"
          onPress={() => {
            Animated.timing(translateY, {
              toValue: screenHeight,
              duration: 250,
              easing: Easing.in(Easing.cubic),
              useNativeDriver: true,
            }).start(() => {
              onClose();
              router.push(ROUTES.ADD_ADDRESS);
            });
          }}
        />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 9999,
    backgroundColor: "#FFFFFF",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },
  closeButton: {
    padding: 8,
  },
  body: {
    flex: 1,
  },
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  list: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 18,
    paddingVertical: 10,
    paddingHorizontal: 18,
    marginBottom: 12,
  },
  itemSelected: {
    borderWidth: 2,
    borderColor: "#000000",
  },
  itemContent: {
    flex: 1,
  },
  itemAlias: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 2,
  },
  itemAddress: {
    fontSize: 12,
    color: "#6B7280",
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
});

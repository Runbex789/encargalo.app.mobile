import { Image } from "expo-image";
import { Motorbike, Star } from "lucide-react-native";
import { Pressable, StyleSheet, View } from "react-native";
import { Text } from "react-native-paper";
import type { Shop } from "../types/shop.types";

interface Props {
  shop: Shop;
  onPress: () => void;
}

export function ShopCard({ shop, onPress }: Props) {
  const imageSource = shop.banner ?? shop.logo;
  const formattedFee = shop.delivery_fee.toLocaleString("es-CO");

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Image
        source={{ uri: imageSource }}
        style={styles.image}
        contentFit="cover"
      />
      <View style={styles.info}>
        <View style={styles.nameRow}>
          <Text style={styles.name} numberOfLines={1}>
            {shop.name}
          </Text>
          <View style={styles.scoreContainer}>
            <Star size={14} color="#f5d60b" fill="#f5d60b" />
            <Text style={styles.scoreText}>{shop.score.toFixed(1)}</Text>
          </View>
        </View>

        <View style={styles.meta}>
          <View style={styles.metaInfo}>
            <Text style={styles.metaText}>{shop.time}</Text>
            <Text style={styles.metaText}>min</Text>
          </View>

          <View style={styles.metaInfo}>
            <Motorbike size={16} color="#6B7280" />
            <Text style={styles.metaText}>{formattedFee}</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 250,
    borderRadius: 16,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: 150,
    borderRadius: 16,
  },
  info: {
    paddingHorizontal: 6,
    paddingVertical: 5,
    gap: 4,
  },
  nameRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  name: {
    fontSize: 17,
    fontWeight: "700",
    color: "#111827",
  },
  scoreContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  scoreText: {
    fontSize: 14,
  },
  meta: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  metaInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  metaText: {
    fontSize: 13,
    color: "#6B7280",
  },
});

import React, { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  FlatList,
  LayoutAnimation,
  UIManager,
  Platform,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RouteProp, useNavigation } from "@react-navigation/native";
import { RootStackParamList } from "../navigation";
import { fetchProductById } from "../api/fakeStoreApi";
import { Product } from "../types";

import { Button, ColorSelector } from "../components";
import { COLORS } from "../helpers/colors";
import { scale } from "../helpers/scale";
import { Header } from "../components";
import { Ionicons } from "@expo/vector-icons";

type Props = {
  route: RouteProp<RootStackParamList, "Details">;
};

if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const { width } = Dimensions.get("window");

const ProductDetailsScreen: React.FC<Props> = ({ route }) => {
  const { productId } = route.params;
  const navigation = useNavigation();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState("black");
  const [selectedSize, setSelectedSize] = useState("M");
  const [expanded, setExpanded] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [carouselIndex, setCarouselIndex] = useState(0);

  const carouselRef = useRef<FlatList>(null);

  const colors = ["black", "silver", "blue", "red"];
  const sizes = ["S", "M", "L", "XL"];
  const suggestedImages = [
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400",
  ];

  const images = product ? [product.image, ...suggestedImages] : [];

  useEffect(() => {
    let mounted = true;
    fetchProductById(productId)
      .then((p) => mounted && setProduct(p))
      .catch((e) => mounted && setError(e.message))
      .finally(() => mounted && setLoading(false));
    return () => {
      mounted = false;
    };
  }, [productId]);

  if (loading) return <ActivityIndicator style={{ flex: 1 }} size="large" />;
  if (error)
    return (
      <View style={styles.center}>
        <Text>Error: {error}</Text>
      </View>
    );
  if (!product) return null;

  const toggleDescription = () => {
    LayoutAnimation.easeInEaseOut();
    setExpanded(!expanded);
  };

  const isClothing = ["men's clothing", "women's clothing"].includes(product.category);

  return (
    <SafeAreaView style={styles.container}>
      <Header
        title="Product Details"
        isBack
        rightButtons={[
          {
            icon: "heart-outline",
            onPress: () => console.log("Favorite Pressed"),
            color: COLORS.primary,
          },
          {
            icon: "share-social-outline",
            onPress: () => console.log("Share Pressed"),
          },
        ]}
        customStyles={{
          height: scale(80),
        }}
      />


      <ScrollView showsVerticalScrollIndicator={false}>
        <Carousel images={images} carouselIndex={carouselIndex} setCarouselIndex={setCarouselIndex} carouselRef={carouselRef} />

        <View style={styles.infoCard}>
          <TitleRow title={product.title} onPressAdd={() => console.log("Add to Cart")} />

          <CategoryRating category={product.category} rating={product.rating?.rate} count={product.rating?.count} />

          <Text style={styles.price}>₹{product.price.toFixed(2)}</Text>

          <Description description={product.description} expanded={expanded} toggleDescription={toggleDescription} />

          <ColorSizeSelector
            colors={colors}
            selectedColor={selectedColor}
            onColorSelect={setSelectedColor}
            sizes={sizes}
            selectedSize={selectedSize}
            onSizeSelect={setSelectedSize}
            showSizes={isClothing}
          />

          <QuantitySelector quantity={quantity} setQuantity={setQuantity} />
        </View>
      </ScrollView>

      <Footer total={product.price * quantity} onBuy={() => console.log("Buy Now")} />
    </SafeAreaView>
  );
};

const Carousel = ({ images, carouselIndex, setCarouselIndex, carouselRef }: any) => {
  const handleScroll = (event: any) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / width);
    setCarouselIndex(index);
  };

  return (
    <View style={styles.carouselContainer}>
      <FlatList
        ref={carouselRef}
        data={images}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(_, i) => i.toString()}
        onScroll={handleScroll}
        renderItem={({ item }) => <Image source={{ uri: item }} style={styles.carouselImage} resizeMode="contain" />}
      />
      <View style={styles.pagination}>
        {images.map((_, i) => (
          <View key={i} style={[styles.dot, i === carouselIndex && { backgroundColor: COLORS.primary }]} />
        ))}
      </View>
    </View>
  );
};

const TitleRow = ({ title, onPressAdd }: { title: string; onPressAdd: () => void }) => (
  <View style={styles.titleRow}>
    <Text style={styles.title}>{title}</Text>
    <TouchableOpacity style={styles.addIcon} onPress={onPressAdd}>
      <Ionicons name="cart" size={24} color={COLORS.primary} />
    </TouchableOpacity>
  </View>
);

const CategoryRating = ({ category, rating, count }: { category?: string; rating?: number; count?: number }) => (
  <View style={styles.categoryRatingRow}>
    <Text style={styles.category}>{category}</Text>
    <Text style={styles.rating}>★ {rating} ({count})</Text>
  </View>
);

const Description = ({ description, expanded, toggleDescription }: any) => (
  <View style={styles.descriptionBox}>
    <Text style={styles.description} numberOfLines={expanded ? undefined : 3}>
      {description}
    </Text>
    <TouchableOpacity onPress={toggleDescription}>
      <Text style={styles.readMore}>{expanded ? "Read Less" : "Read More"}</Text>
    </TouchableOpacity>
  </View>
);

const ColorSizeSelector = ({ colors, selectedColor, onColorSelect, sizes, selectedSize, onSizeSelect, showSizes }: any) => (
  <View style={styles.colorSizeRow}>
    <ColorSelector colors={colors} selected={selectedColor} onSelect={onColorSelect} />
    {showSizes && (
      <View style={styles.sizesRow}>
        {sizes.map((size: string) => (
          <TouchableOpacity
            key={size}
            style={[
              styles.sizeBox,
              selectedSize === size && { borderColor: COLORS.primary, backgroundColor: COLORS.primary + "20" },
            ]}
            onPress={() => onSizeSelect(size)}
          >
            <Text style={[styles.sizeText, selectedSize === size && { color: COLORS.primary, fontWeight: "700" }]}>
              {size}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    )}
  </View>
);

const QuantitySelector = ({ quantity, setQuantity }: any) => (
  <View style={styles.quantityRow}>
    <Text style={styles.quantityLabel}>Quantity:</Text>
    <View style={styles.counter}>
      <TouchableOpacity style={styles.counterBtnContainer} onPress={() => quantity > 1 && setQuantity(quantity - 1)}>
        <Text style={styles.counterBtn}>−</Text>
      </TouchableOpacity>
      <Text style={styles.counterValue}>{quantity}</Text>
      <TouchableOpacity style={styles.counterBtnContainer} onPress={() => setQuantity(quantity + 1)}>
        <Text style={styles.counterBtn}>＋</Text>
      </TouchableOpacity>
    </View>
  </View>
);

const Footer = ({ total, onBuy }: any) => (
  <View style={styles.footer}>
    <View>
      <Text style={styles.totalText}>Total Price</Text>
      <Text style={styles.totalPrice}>₹{total.toFixed(2)}</Text>
    </View>
    <Button title="Buy Now" onPress={onBuy} style={styles.buyNowButton} />
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  carouselContainer: { width: "100%", height: scale(350), marginBottom: scale(16) },
  carouselImage: { width, height: scale(350) },
  pagination: { flexDirection: "row", justifyContent: "center", marginVertical: scale(16) },
  dot: { width: scale(8), height: scale(8), borderRadius: scale(4), backgroundColor: COLORS.border, marginHorizontal: scale(4) },
  infoCard: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: scale(24),
    borderTopRightRadius: scale(24),
    paddingVertical: scale(22),
    paddingHorizontal: scale(22),
    marginTop: -scale(24),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  titleRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: scale(12) },
  title: { fontSize: scale(24), fontWeight: "700", color: COLORS.text, flex: 1 },
  addIcon: { width: scale(48), height: scale(48), borderRadius: scale(24), alignItems: "center", justifyContent: "center", marginLeft: scale(12) },
  categoryRatingRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: scale(10) },
  category: { fontSize: scale(14), color: COLORS.textSecondary, textTransform: "capitalize" },
  rating: { fontSize: scale(14), color: COLORS.textSecondary },
  price: { fontSize: scale(22), fontWeight: "700", color: COLORS.primary, marginBottom: scale(14) },
  descriptionBox: { marginBottom: scale(20) },
  description: { fontSize: scale(14), lineHeight: 22, color: COLORS.text },
  readMore: { marginTop: 6, color: COLORS.primary, fontSize: scale(14) },
  colorSizeRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: scale(22) },
  sizesRow: { flexDirection: "row", justifyContent: "space-between", flex: 1 },
  sizeBox: { flex: 1, minWidth: scale(36), height: scale(36), borderRadius: scale(12), borderWidth: 1, borderColor: COLORS.border, alignItems: "center", justifyContent: "center", marginHorizontal: scale(4) },
  sizeText: { fontSize: scale(12), color: COLORS.text },
  quantityRow: { flexDirection: "row", alignItems: "center", marginBottom: scale(24) },
  quantityLabel: { fontSize: scale(14), color: COLORS.text, marginRight: scale(16) },
  counter: { flexDirection: "row", alignItems: "center" },
  counterBtnContainer: { backgroundColor: COLORS.surface, borderRadius: scale(12), paddingHorizontal: scale(10), paddingVertical: scale(4), marginHorizontal: scale(4), shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.15, shadowRadius: 2, elevation: 2 },
  counterBtn: { fontSize: scale(20), color: COLORS.primary, fontWeight: "700" },
  counterValue: { fontSize: scale(16), marginHorizontal: scale(10), fontWeight: "600" },
  footer: { flexDirection: "row", justifyContent: "space-between", paddingHorizontal: scale(20), paddingVertical: scale(16), borderTopWidth: 1, borderTopColor: COLORS.border, backgroundColor: COLORS.surface, alignItems: "center" },
  totalText: { fontSize: scale(14), color: COLORS.textSecondary },
  totalPrice: { fontSize: scale(24), fontWeight: "700", color: COLORS.primary },
  buyNowButton: { flex: 1, marginLeft: scale(16), borderRadius: scale(12), paddingVertical: scale(12) },
});

export default ProductDetailsScreen;

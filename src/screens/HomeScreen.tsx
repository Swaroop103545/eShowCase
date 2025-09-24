import React, { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ScrollView,
  Dimensions,
  TouchableOpacity,
  Keyboard,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";

import { SearchBar, PromoBanner, CategoryButton, ProductCard } from "../components";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  getProducts,
  getCategories,
  getProductsByCategory,
  addRecentlyViewed,
} from "../store/productsSlice";
import { Product } from "../types";
import { RootStackParamList } from "../navigation";
import { scale } from "../helpers/scale";
import { COLORS } from "../helpers/colors";
import Header from "../components/common/Header";

type HomeNav = StackNavigationProp<RootStackParamList, "Home">;
const { width } = Dimensions.get("window");

const CYBER_BANNERS = [
  { id: "1", title: "Cyber Linio", color: "#FF6600" },
  { id: "2", title: "Cyber Linio", color: "#6C63FF" },
  { id: "3", title: "Cyber Linio", color: "#FF3366" },
];

const HomeScreen = () => {
  const navigation = useNavigation<HomeNav>();
  const dispatch = useAppDispatch();
  const bannerRef = useRef<FlatList>(null);

  const [search, setSearch] = useState("");
  const [filteredResults, setFilteredResults] = useState<Product[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [bannerIndex, setBannerIndex] = useState(0);

  const {
    status,
    categories,
    categoriesStatus,
    selectedCategory,
    categoryItems,
    recentlyViewed,
  } = useAppSelector((state) => state.products);

  const user = useAppSelector((state) => state.auth.user);

  useEffect(() => {
    if (status === "idle") dispatch(getProducts());
    if (categoriesStatus === "idle") dispatch(getCategories());
  }, [dispatch, status, categoriesStatus]);

  useEffect(() => {
    if (selectedCategory) {
      dispatch(getProductsByCategory(selectedCategory));
    }
  }, [selectedCategory, dispatch]);

  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex = (bannerIndex + 1) % CYBER_BANNERS.length;
      setBannerIndex(nextIndex);
      bannerRef.current?.scrollToIndex({ index: nextIndex, animated: true });
    }, 3000);
    return () => clearInterval(interval);
  }, [bannerIndex]);

  useEffect(() => {
    if (!search) {
      setFilteredResults([]);
      setShowDropdown(false);
      return;
    }
    const searchLower = search.toLowerCase();
    const results = [...categoryItems, ...recentlyViewed].filter((p) =>
      p.title.toLowerCase().includes(searchLower)
    );
    setFilteredResults(results);
    setShowDropdown(true);
  }, [search, categoryItems, recentlyViewed]);

  const handleProductPress = (product: Product) => {
    dispatch(addRecentlyViewed(product));
    navigation.navigate("Details", { productId: product.id });
    setSearch("");
    setShowDropdown(false);
    Keyboard.dismiss();
  };

  const renderBanner = ({ item }: { item: typeof CYBER_BANNERS[0] }) => (
    <PromoBanner
      title={item.title}
      discount="40%"
      subtitle="in Technology"
      style={{
        backgroundColor: item.color,
        width: width - scale(32),
        marginHorizontal: scale(4),
      }}
      onPress={() => console.log("Promo clicked")}
    />
  );

  const renderProductCard = (item: Product, style: any) => (
    <ProductCard product={item} onPress={() => handleProductPress(item)} style={style} />
  );

  const renderDropdownItem = ({ item }: { item: Product }) => {
    const index = item.title.toLowerCase().indexOf(search.toLowerCase());
    const before = item.title.substring(0, index);
    const match = item.title.substring(index, index + search.length);
    const after = item.title.substring(index + search.length);

    return (
      <TouchableOpacity
        style={styles.dropdownItem}
        onPress={() => handleProductPress(item)}
      >
        <Image source={{ uri: item.image }} style={styles.dropdownImage} />
        <Text style={styles.dropdownText}>
          {index === -1 ? item.title : <>
            {before}
            <Text style={{ color: COLORS.primary, fontWeight: "700" }}>{match}</Text>
            {after}
          </>}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background }}>
      <Header
        title={`Hi ${user?.name || 'Guest'}`}

      />

      <ScrollView
        stickyHeaderIndices={[0]}
        style={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ zIndex: 1, backgroundColor: COLORS.background }}>
          <SearchBar
            value={search}
            onChangeText={setSearch}
            placeholder="Search products"
            onNotificationPress={() => console.log("Notification pressed")}
          />
          {showDropdown && filteredResults.length > 0 && (
            <View style={styles.dropdown}>
              <FlatList
                data={filteredResults}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderDropdownItem}
                keyboardShouldPersistTaps="handled"
              />
            </View>
          )}
        </View>

        <FlatList
          ref={bannerRef}
          data={CYBER_BANNERS}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          renderItem={renderBanner}
          style={{ marginVertical: scale(16) }}
        />

        <View style={styles.categoriesContainer}>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item}
            data={categories}
            renderItem={({ item }) => (
              <CategoryButton
                title={item}
                active={selectedCategory === item}
                onPress={() => dispatch(getProductsByCategory(item))}
              />
            )}
            contentContainerStyle={styles.categoriesContent}
          />
        </View>

        <Section title="Hot Sales">
          <FlatList
            data={categoryItems}
            renderItem={({ item }) => renderProductCard(item, styles.hotSalesCard)}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.hotSalesList}
            ListEmptyComponent={<Text style={styles.emptyText}>No products found</Text>}
          />
        </Section>

        <Section title="Recently Viewed">
          {recentlyViewed.length > 0 ? (
            <FlatList
              data={recentlyViewed}
              renderItem={({ item }) => renderProductCard(item, styles.recentlyViewedCard)}
              keyExtractor={(item) => item.id.toString()}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.recentlyViewedList}
            />
          ) : (
            <Text style={styles.emptyText}>No recently viewed products yet</Text>
          )}
        </Section>
      </ScrollView>
    </SafeAreaView>
  );
};

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <View style={styles.section}>
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
    {children}
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1 },
  categoriesContainer: { marginVertical: scale(16) },
  categoriesContent: { paddingHorizontal: scale(16) },
  section: { marginVertical: scale(16) },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: scale(24), marginBottom: scale(12) },
  sectionTitle: { fontSize: scale(18), fontWeight: "600", color: COLORS.text },
  hotSalesList: { paddingHorizontal: scale(16) },
  hotSalesCard: { marginRight: scale(16), width: scale(160) },
  recentlyViewedList: { paddingHorizontal: scale(16) },
  recentlyViewedCard: { width: scale(140), marginRight: scale(16) },
  emptyText: { textAlign: "center", color: COLORS.textSecondary, fontSize: scale(14), paddingHorizontal: scale(24) },
  dropdown: {
    position: "absolute",
    top: scale(60),
    left: scale(16),
    right: scale(16),
    backgroundColor: COLORS.surface,
    borderRadius: scale(12),
    paddingVertical: scale(8),
    maxHeight: scale(200),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  dropdownItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: scale(10),
    paddingHorizontal: scale(16),
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  dropdownText: {
    fontSize: scale(14),
    color: COLORS.text,
    marginLeft: scale(12),
  },
  dropdownImage: {
    width: scale(40),
    height: scale(40),
    borderRadius: scale(8),
    resizeMode: "cover",
  },
});

export default HomeScreen;

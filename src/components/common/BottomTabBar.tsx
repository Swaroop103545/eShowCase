import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from "react-native";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { COLORS } from "../../helpers/colors";
import { scale } from "../../helpers/scale";
import {MaterialCommunityIcons} from "@expo/vector-icons";

const TAB_ICONS: Record<string, string> = {
  Home: "home-outline",
  Analytics: "chart-pie",
  Records: "cash",
  Favorites: "heart-outline",
  Profile: "account-outline",
};
// const TAB_ICONS: Record<string, string> = {
//   Home: "home-outline",
//   Search: "search-outline",
//   Cart: "cart-outline",
//   Favorites: "heart-outline",
//   Profile: "account-outline",
// };

const TabItem = ({
  label,
  focused,
  onPress,
}: {
  label: string;
  focused: boolean;
  onPress: () => void;
}) => {
  const iconName = TAB_ICONS[label] || "ellipse-outline";

  const scaleAnim = React.useRef(new Animated.Value(focused ? 1.1 : 1)).current;

  React.useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: focused ? 1.1 : 1,
      useNativeDriver: true,
      friction: 4,
    }).start();
  }, [focused]);

  return (
    <TouchableOpacity style={styles.tab} onPress={onPress} activeOpacity={0.8}>
      <Animated.View
        style={[
          styles.tabContent,
          focused && styles.tabActive,
          { transform: [{ scale: scaleAnim }] },
        ]}
      >
        <MaterialCommunityIcons
          name={iconName}
          size={scale(22)}
          color={focused ? COLORS.background : COLORS.textSecondary}
        />
        {focused && (
          <Text style={[styles.label, focused && styles.labelActive]}>
            {label}
          </Text>
        )}
      </Animated.View>
    </TouchableOpacity>
  );
};

const BottomTabBar: React.FC<BottomTabBarProps> = ({
  state,
  descriptors,
  navigation,
}) => {
  return (
    <View style={styles.container}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? (options.tabBarLabel as string)
            : options.title !== undefined
            ? options.title
            : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TabItem
            key={route.key}
            label={label as string}
            focused={isFocused}
            onPress={onPress}
          />
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: COLORS.background,
    borderTopWidth: 0.2,
    borderTopColor: COLORS.border,
    paddingVertical: scale(14),
    paddingHorizontal: scale(8),
  },
  tab: {
    flex: 1,
    alignItems: "center",
  },
  tabContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: scale(6),
    paddingVertical: scale(10),
    paddingHorizontal: scale(18),
    borderRadius: scale(30),
    backgroundColor: "transparent",
  },
  tabActive: {
    backgroundColor: COLORS.primary,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },
  label: {
    fontSize: scale(12),
    color: COLORS.background,
    fontWeight: "600",
  },
});

export default BottomTabBar;

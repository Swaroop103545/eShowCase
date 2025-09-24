import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ViewStyle } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../helpers/colors";
import { scale } from "../../helpers/scale";
import { useNavigation } from "@react-navigation/native";

type HeaderButton = {
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  color?: string;
  size?: number;
};

type HeaderProps = {
  title?: string;
  isBack?: boolean;
  rightButtons?: HeaderButton[];
  customStyles?: ViewStyle;
};

const Header: React.FC<HeaderProps> = ({ title = "Title", isBack, rightButtons, customStyles }) => {
  const navigation = useNavigation();

  return (
    <View style={[styles.container, {...customStyles}]}>
      {isBack ? <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={24} color={COLORS.text} />
      </TouchableOpacity>: null}

      <Text style={styles.title}>{title}</Text>

      <View style={styles.rightButtons}>
        {rightButtons?.map((btn, index) => (
          <TouchableOpacity key={index} style={styles.iconButton} onPress={btn.onPress}>
            <Ionicons name={btn.icon} size={btn.size || 22} color={btn.color || COLORS.text} />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: scale(60),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: scale(16),
    borderBottomColor: COLORS.border,
  },
  backButton: {
    width: scale(40),
    height: scale(40),
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: scale(18),
    fontWeight: "700",
    color: COLORS.text,
  },
  rightButtons: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconButton: {
    width: scale(40),
    height: scale(40),
    alignItems: "center",
    justifyContent: "center",
    marginLeft: scale(8),
  },
});

export default Header;

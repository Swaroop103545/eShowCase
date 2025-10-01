import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { COLORS } from "../../helpers/colors";

interface HighlightCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon?: React.ReactNode;
}

const HighlightCard: React.FC<HighlightCardProps> = ({ title, value, subtitle, icon }) => {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        {icon && <View style={styles.icon}>{icon}</View>}
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{title}</Text>
          {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        </View>
        <Text style={styles.value}>{value}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 12,
    marginVertical: 6,
  },
  row: { flexDirection: "row", alignItems: "center" },
  icon: { marginRight: 8 },
  title: { fontSize: 14, fontWeight: "600", color: COLORS.white },
  subtitle: { fontSize: 12, color: COLORS.gray },
  value: { fontSize: 16, fontWeight: "700", color: COLORS.white },
});

export default HighlightCard;

import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { TYPO } from "../../helpers/typography";

interface SectionHeaderProps {
  title: string;
  rightContent?: React.ReactNode;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ title, rightContent }) => {
  return (
    <View style={styles.container}>
      <Text style={TYPO.heading}>{title}</Text>
      {rightContent && <View>{rightContent}</View>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 8,
  },
});

export default SectionHeader;

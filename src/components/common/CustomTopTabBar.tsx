import React, { useRef, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import PagerView from "react-native-pager-view";
import { COLORS } from "../../helpers/colors";
import { scale } from "../../helpers/scale";

const tabs = ["Weekly", "Monthly", "Yearly"];

const CustomTopBar = () => {
  const pagerRef = useRef<PagerView>(null);
  const [activeTab, setActiveTab] = useState(0);

  const handleTabPress = (index: number) => {
    setActiveTab(index);
    pagerRef.current?.setPage(index);
  };

  return (
    <View style={{ flex: 1 }}>
      {/* Custom Top Tab Bar */}
      <View style={styles.tabContainer}>
        {tabs.map((tab, index) => {
          const isActive = index === activeTab;
          return (
            <TouchableOpacity
              key={tab}
              style={[styles.tab, isActive && styles.activeTab]}
              onPress={() => handleTabPress(index)}
            >
              <Text style={[styles.tabText, isActive && styles.activeTabText]}>
                {tab}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Swipeable Pager */}
      <PagerView
        ref={pagerRef}
        style={{ flex: 1 }}
        initialPage={0}
        onPageSelected={(e) => setActiveTab(e.nativeEvent.position)}
      >
        <View key="1" style={styles.page}>
          <Text style={styles.pageText}>Weekly Analytics (dynamic data here)</Text>
        </View>
        <View key="2" style={styles.page}>
          <Text style={styles.pageText}>Monthly Analytics (dynamic data here)</Text>
        </View>
        <View key="3" style={styles.page}>
          <Text style={styles.pageText}>Yearly Analytics (dynamic data here)</Text>
        </View>
      </PagerView>
    </View>
  );
};

const styles = StyleSheet.create({
  tabContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: COLORS.background,
    paddingVertical: scale(10),
  },
  tab: {
    paddingVertical: scale(6),
    paddingHorizontal: scale(16),
    borderRadius: scale(20),
  },
  activeTab: {
    backgroundColor: COLORS.primary,
  },
  tabText: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.surface,
  },
  activeTabText: {
    color: COLORS.white,
  },
  page: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  pageText: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.white,
  },
});

export default CustomTopBar;

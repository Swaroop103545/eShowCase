import React, { useRef, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import PagerView from "react-native-pager-view";
import { VictoryPie, VictoryChart, VictoryLine } from "victory-native";
import { COLORS } from "../helpers/colors";
import { scale } from "../helpers/scale";
import { TYPO } from "../helpers/typography";
import { SafeAreaView } from "react-native-safe-area-context";
import { Header, TopToggleTabs } from "../components";

const tabs = ["Weekly", "Monthly", "Yearly"];

const AnalyticsScreen = () => {
  const pagerRef = useRef<PagerView>(null);
  const [activeTab, setActiveTab] = useState<'weekly' | 'monthly' | 'yearly'>('weekly');


  const handleTabPress = (index: number) => {
    setActiveTab(index);
    pagerRef.current?.setPage(index);
  };

  const weeklyData = [
    { x: "Food", y: 120 },
    { x: "Transport", y: 60 },
    { x: "Shopping", y: 80 },
  ];

  const monthlyData = [
    { x: "Food", y: 450 },
    { x: "Transport", y: 250 },
    { x: "Shopping", y: 200 },
    { x: "Entertainment", y: 150 },
  ];

  const yearlyData = [
    { x: "Food", y: 5200 },
    { x: "Transport", y: 3000 },
    { x: "Shopping", y: 4100 },
    { x: "Entertainment", y: 2500 },
    { x: "Bills", y: 6000 },
  ];

  return (
    // <View style={{ flex: 1, backgroundColor: COLORS.background }}>
    //   {/* Custom Top Tab Bar */}
    //   <View style={styles.tabContainer}>
    //     {tabs.map((tab, index) => {
    //       const isActive = index === activeTab;
    //       return (
    //         <TouchableOpacity
    //           key={tab}
    //           style={[styles.tab, isActive && styles.activeTab]}
    //           onPress={() => handleTabPress(index)}
    //         >
    //           <Text style={[styles.tabText, isActive && styles.activeTabText]}>
    //             {tab}
    //           </Text>
    //         </TouchableOpacity>
    //       );
    //     })}
    //   </View>

    //   {/* Swipable Pager */}
    //   <PagerView
    //     ref={pagerRef}
    //     style={{ flex: 1 }}
    //     initialPage={0}
    //     onPageSelected={(e) => setActiveTab(e.nativeEvent.position)}
    //   >
    //     {/* WEEKLY */}
    //     <ScrollView key="1" contentContainerStyle={styles.page}>
    //       <Text style={TYPO.heading}>Weekly Expenses</Text>
    //       <VictoryPie
    //         data={weeklyData}
    //         innerRadius={70}
    //         colorScale={["#FF5733", "#33B5FF", "#4CAF50"]}
    //         width={300}
    //         height={300}
    //       />
    //     </ScrollView>

    //     {/* MONTHLY */}
    //     <ScrollView key="2" contentContainerStyle={styles.page}>
    //       <Text style={TYPO.heading}>Monthly Expenses</Text>
    //       <VictoryPie
    //         data={monthlyData}
    //         innerRadius={70}
    //         colorScale={["#FF5733", "#33B5FF", "#9C27B0", "#FFC107"]}
    //         width={300}
    //         height={300}
    //       />
    //       <VictoryChart>
    //         <VictoryLine
    //           data={[
    //             { x: "Jan", y: 200 },
    //             { x: "Feb", y: 350 },
    //             { x: "Mar", y: 280 },
    //             { x: "Apr", y: 400 },
    //           ]}
    //           style={{ data: { stroke: COLORS.primary } }}
    //         />
    //       </VictoryChart>
    //     </ScrollView>

    //     {/* YEARLY */}
    //     <ScrollView key="3" contentContainerStyle={styles.page}>
    //       <Text style={TYPO.heading}>Yearly Expenses</Text>
    //       <VictoryPie
    //         data={yearlyData}
    //         innerRadius={70}
    //         colorScale={["#FF5733", "#33B5FF", "#9C27B0", "#FFC107", "#4CAF50"]}
    //         width={320}
    //         height={320}
    //       />
    //     </ScrollView>
    //   </PagerView>
    // </View>

    <>
      <SafeAreaView style={{flex: 1, backgroundColor: COLORS.background}}>
        <Header isHeader title="Analytics" isBack />
        <TopToggleTabs activeTab={activeTab} onTabChange={setActiveTab} />

      <PagerView
        ref={pagerRef}
        style={{ flex: 1 }}
        initialPage={0}
        onPageSelected={(e) => setActiveTab(e.nativeEvent.position)}
      >
        {/* WEEKLY */}
        <ScrollView key="1" contentContainerStyle={styles.page}>
          <Text style={TYPO.heading}>Weekly Expenses</Text>
          <VictoryPie
            data={weeklyData}
            innerRadius={70}
            colorScale={["#FF5733", "#33B5FF", "#4CAF50"]}
            width={300}
            height={300}
          />
        </ScrollView>

        {/* MONTHLY */}
        <ScrollView key="2" contentContainerStyle={styles.page}>
          <Text style={TYPO.heading}>Monthly Expenses</Text>
          <VictoryPie
            data={monthlyData}
            innerRadius={70}
            colorScale={["#FF5733", "#33B5FF", "#9C27B0", "#FFC107"]}
            width={300}
            height={300}
          />
          <VictoryChart>
            <VictoryLine
              data={[
                { x: "Jan", y: 200 },
                { x: "Feb", y: 350 },
                { x: "Mar", y: 280 },
                { x: "Apr", y: 400 },
              ]}
              style={{ data: { stroke: COLORS.primary } }}
            />
          </VictoryChart>
        </ScrollView>

        {/* YEARLY */}
        <ScrollView key="3" contentContainerStyle={styles.page}>
          <Text style={TYPO.heading}>Yearly Expenses</Text>
          <VictoryPie
            data={yearlyData}
            innerRadius={70}
            colorScale={["#FF5733", "#33B5FF", "#9C27B0", "#FFC107", "#4CAF50"]}
            width={320}
            height={320}
          />
        </ScrollView>
      </PagerView>

      </SafeAreaView>
    </>
  );
};

const styles = StyleSheet.create({
  tabContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: COLORS.background,
    // paddingVertical: scale(10),
  },
  tab: {
    paddingVertical: scale(6),
    paddingHorizontal: scale(16),
    borderRadius: scale(4),
  },
  activeTab: {
    borderBottomWidth: scale(2),
    borderColor: COLORS.primary,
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
    alignItems: "center",
    paddingVertical: scale(20),
  },
});

export default AnalyticsScreen;

import React, { useState, useMemo } from 'react';
import { View, Text, SectionList, ScrollView, TouchableOpacity } from 'react-native';
import { COLORS } from '../helpers/colors';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CustomCard, Header, SearchBar, TopToggleTabs } from '../components';
import { TYPO } from '../helpers/typography';
import { scale } from '../helpers/scale';
import { MaterialCommunityIcons } from '@expo/vector-icons'

const TransactionsData = {
  weekly: [
    {
      title: 'This Week',
      data: [
        { id: '1', title: 'Super Market', subTitle: 'Groceries', amount: 450, icon: 'calendar' },
        { id: '2', title: 'Coffee Shop', subTitle: 'Snacks', amount: 120, icon: 'calendar' },
      ],
    },
  ],
  monthly: [
    {
      title: 'This Month',
      data: [
        { id: '5', title: 'Rent', subTitle: 'Housing', amount: 15000, icon: 'home' },
        { id: '6', title: 'Gym Membership', subTitle: 'Health', amount: 1200, icon: 'dumbbell' },
        { id: '7', title: 'Internet Bill', subTitle: 'Utilities', amount: 900, icon: 'wifi' },
      ],
    },
  ],
  yearly: [
    {
      title: 'This Year',
      data: [
        { id: '8', title: 'Vacation', subTitle: 'Travel', amount: 50000, icon: 'vocation' },
      ],
    },
  ],
};

const TransactionsScreen = () => {
  const [activeTab, setActiveTab] = useState<'weekly' | 'monthly' | 'yearly'>('weekly');

  const filteredData = useMemo(() => TransactionsData[activeTab], [activeTab]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background }}>
      <Header isBack isHeader title="Transactions" />

      <ScrollView>
        <TopToggleTabs activeTab={activeTab} onTabChange={setActiveTab} />

        <SearchBar
          placeholder="Search Transactions"
          value=""
          onChangeText={() => {}}
          onCalendarPress={() => {}}
        />

        <SectionList
          sections={filteredData}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <CustomCard
              title={item.title}
              subTitle={item.subTitle}
              amount={'positive'}
              value={item.amount}
              icon={item.icon}
              variant="transactions"
              CustomContainerStyles={{ padding: scale(4) }}
              CustomTitleStyles={{fontWeight: '500', paddingVertical: scale(4)}}
            />
          )}
          renderSectionHeader={({ section: { title } }) => (
          <View style={{flexDirection: 'row', marginTop: scale(10), justifyContent: 'space-between', alignItems: 'center'}}>
            <Text
              style={[
                TYPO.subheading,
                {
                  paddingVertical: 8,
                  paddingHorizontal: 16,
                  fontWeight: '700',
                  fontSize: 18,
                  color: COLORS.surface,
                },
              ]}
              >
              {title}
            </Text>
            <TouchableOpacity style={{flexDirection: 'row', alignItems: 'center', marginRight: scale(10)}}>
            <MaterialCommunityIcons name='download-circle-outline' size={22} color={COLORS.surface} />
            </TouchableOpacity>
          </View>
          )}
          contentContainerStyle={{ paddingHorizontal: scale(10) }}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default TransactionsScreen;

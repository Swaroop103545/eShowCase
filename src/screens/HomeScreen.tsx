import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, FlatList, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation';
import { scale } from '../helpers/scale';
import { COLORS } from '../helpers/colors';
import Header from '../components/common/Header';
import { Button, CategoryTitle, CustomBottomSheet, CustomCard, Input, PromoBanner, TransactionBottomSheet } from '../components';
import { ref } from 'yup';
import { BottomSheetRef } from '../components/common/CustomBottomSheet';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { TYPO } from '../helpers/typography';

type HomeNav = StackNavigationProp<RootStackParamList, 'Home'>;

const customCards = [
  {
    title: 'Monthly Comparison',
    subTitle: 'Expenses vs Last Month',
    amount: 'positive',
    value: '+ $456',
    icon: 'calendar',
    color: COLORS.gradientEnd,
  },
  {
    title: 'Monthly Comparison',
    subTitle: 'Expenses vs Last Month',
    amount: 'negative',
    value: '- $456',
    icon: 'calendar',
    color: COLORS.gradientEnd,
  },
]
const Transactions = [
  {
    title: 'Electricity Bill',
    subTitle: 'Utilities',
    amount: 'negative',
    value: '- $456',
    icon: 'transmission-tower',
    color: COLORS.gradientEnd,
  },
  {
    title: 'Food Dining',
    subTitle: 'Dining Out',
    amount: 'negative',
    value: '- $456',
    icon: 'food',
    color: COLORS.gradientEnd,
  },
]

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<HomeNav>();
  const [type, setType] = useState<'expense' | 'income'>('expense');
  const sheetRef = useRef<BottomSheetRef>(null);
  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        isAvatar
        rightButtons={[
          { icon: 'sparkles', onPress: () => navigation.navigate('') },
          {
            icon: 'notifications-outline',
            onPress: () => navigation.navigate(''),
          },
        ]}
      />

      <ScrollView style={styles.container}>
        <PromoBanner
          balance='$ 12,345.00'
          income='$ 5,678.00'
          expense='$ 5,432.00'
          onPress={() => navigation.navigate('')}
        />

        <Button
          title='Add Transaction'
          onPress={() => sheetRef.current?.open()}
        />

        <CategoryTitle title='Highlights' icon='poll' customStyles={{marginVertical: scale(10), marginTop: scale(16)}} onPress={() => navigation.navigate('')} />

        <FlatList
          data={customCards}
          renderItem={({item}) => <CustomCard {...item} />}
         />

        <CategoryTitle title='Transactions' icon='cash' customStyles={{marginVertical: scale(10), marginTop: scale(16)}} onPress={() => navigation.navigate('')} />

        <FlatList
          data={Transactions}
          renderItem={({item}) => <CustomCard {...item} />}
         />

      </ScrollView>

      <TransactionBottomSheet ref={sheetRef} />

      {/* <CustomBottomSheet ref={bottomSheetRef}>
        <AddTransactionSection />
      </CustomBottomSheet> */}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: scale(20),
  },
  content: {
    padding: 16,
  },
  header: {
    alignItems: 'center',
    marginBottom: 12,
  },
  headerText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: '#222',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 16,
  },
  toggleBtn: {
    flex: 1,
    padding: 12,
    alignItems: 'center',
  },
  activeToggle: {
    backgroundColor: '#333',
  },
  toggleText: {
    color: '#fff',
    fontWeight: '500',
  },
  label: {
    color: '#ccc',
    marginBottom: 6,
    marginTop: 12,
  },
  input: {
    backgroundColor: '#222',
    color: '#fff',
    padding: 12,
    borderRadius: 8,
  },
  dropdown: {
    backgroundColor: '#222',
    padding: 12,
    borderRadius: 8,
  },
  uploadBox: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#555',
    borderRadius: 10,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 6,
  },
  submitBtn: {
    backgroundColor: '#00E676',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  submitText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  },

});

export default HomeScreen;

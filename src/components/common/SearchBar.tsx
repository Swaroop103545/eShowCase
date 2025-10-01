import React from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS } from '../../helpers/colors';
import { TYPO } from '../../helpers/typography';
import { scale } from '../../helpers/scale';
import { Ionicons } from '@expo/vector-icons';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onCalendarPress?: () => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ 
  value, 
  onChangeText, 
  placeholder = "Search products",
  onCalendarPress 
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Ionicons name='search' size={16} />
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={COLORS.textSecondary}
        />
      </View>
      {onCalendarPress && (
        <TouchableOpacity style={styles.notificationButton} onPress={onCalendarPress}>
          <View style={styles.notificationIcon}>
            <Ionicons name='calendar-outline' size={18}/>
          </View>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: scale(16),
    paddingVertical: scale(8),
  },
  searchContainer: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: scale(10),
    paddingHorizontal: scale(16),
    height: scale(50),
    alignItems: 'center',
    flexDirection: 'row',
    gap: scale(6)
  },
  input: {
    ...TYPO.body,
    color: COLORS.text,
    fontSize: scale(16),
  },
  notificationButton: {
    marginLeft: scale(12),
    width: scale(50),
    height: scale(50),
    borderRadius: scale(10),
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationIcon: {
    width: scale(30),
    height: scale(30),
    borderRadius: scale(12),
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationDot: {
    position: 'absolute',
    top: -scale(2),
    right: -scale(2),
    width: scale(8),
    height: scale(8),
    borderRadius: scale(4),
    backgroundColor: COLORS.primary,
  },
});

export default SearchBar;

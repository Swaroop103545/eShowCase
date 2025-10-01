import React from 'react';
import { View, TextInput, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { COLORS } from '../../helpers/colors';
import { TYPO } from '../../helpers/typography';
import { scale } from '../../helpers/scale';

interface InputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  error?: string;
  secureTextEntry?: boolean;
  icon?: React.ReactNode;
  keyboard?: Keyboard;
  isMultiline?: boolean;
  onIconPress?: () => void;
  style?: any;
}

type Keyboard = 'default' | 'numeric'
const Input: React.FC<InputProps> = ({
  value,
  onChangeText,
  placeholder,
  error,
  secureTextEntry,
  icon,
  keyboard,
  isMultiline,
  onIconPress,
  style,
}) => {
  return (
    <View style={{...style }}>
      <View style={[styles.container, error && styles.errorBorder, {...style}]}>
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={COLORS.textSecondary}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboard}
          multiline={isMultiline}
        />
        {icon && (
          <TouchableOpacity onPress={onIconPress} style={styles.iconContainer}>
            {icon}
          </TouchableOpacity>
        )}
      </View>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.inputBg,
    borderRadius: scale(12),
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: scale(16),
    height: scale(54),
  },
  input: {
    flex: 1,
    fontSize: TYPO.body.fontSize,
    fontWeight: '400',
    fontFamily: TYPO.body.fontFamily,
    color: COLORS.text,
  },
  iconContainer: {
    marginLeft: scale(8),
  },
  errorText: {
    color: COLORS.error,
    fontSize: scale(12),
    marginTop: scale(4),
    marginLeft: scale(4),
  },
  errorBorder: {
    borderColor: COLORS.error,
  },
});

export default Input;

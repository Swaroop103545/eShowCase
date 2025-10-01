import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet, Image } from 'react-native';
import { COLORS } from '../../helpers/colors';
import { TYPO } from '../../helpers/typography';
import { scale } from '../../helpers/scale';
import { Ionicons } from '@expo/vector-icons';

interface SocialLoginButtonProps {
  type: 'facebook' | 'google';
  google?: boolean;
  onPress: () => void;
}

const SocialLoginButton: React.FC<SocialLoginButtonProps> = ({ type, google, onPress }) => {
  return(
  <TouchableOpacity style={[styles.button, type === 'facebook' ? styles.facebook : styles.google]} onPress={onPress}>
    <Ionicons name={google ? 'logo-google' : 'logo-facebook'} size={18} color={COLORS.surface} style={{marginRight: scale(8)}} />
    <Text style={styles.text}>{type.charAt(0).toUpperCase() + type.slice(1)}</Text>
  </TouchableOpacity>
)};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: scale(12),
    height: scale(48),
    marginHorizontal: scale(8),
    flex: 1,
  },
  facebook: {
    backgroundColor: COLORS.facebook,
  },
  google: {
    backgroundColor: COLORS.google,
  },
  icon: {
    width: scale(24),
    height: scale(24),
    marginRight: scale(8),
  },
  text: {
    ...TYPO.body,
    color: COLORS.surface,
    fontWeight: 'bold',
  },
});

export default SocialLoginButton;

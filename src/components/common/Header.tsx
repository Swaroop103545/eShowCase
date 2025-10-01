import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../helpers/colors';
import { scale } from '../../helpers/scale';
import { useNavigation } from '@react-navigation/native';
import { TYPO } from '../../helpers/typography';

type HeaderButton = {
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  color?: string;
  size?: number;
};

type HeaderProps = {
  title?: string;
  isBack?: boolean;
  isAvatar?: boolean;
  isHeader?: boolean;
  rightButtons?: HeaderButton[];
  customStyles?: ViewStyle;
};

const Header: React.FC<HeaderProps> = ({
  title = 'Swaroop Prataparao',
  isBack,
  isAvatar,
  isHeader,
  rightButtons,
  customStyles,
}) => {
  const navigation = useNavigation();

  const handleGoBack = () => navigation.goBack();

  return (
    <View style={StyleSheet.flatten([styles.container, customStyles])}>
      {isBack && (
        <TouchableOpacity style={styles.backButton} onPress={handleGoBack}>
          <Ionicons name='arrow-back-circle-outline' size={30} color={COLORS.white} />
        </TouchableOpacity>
      )}

      {isAvatar && <AvatarSection title={title} onPress={handleGoBack} />}
      {isHeader && <HeaderSection title={title} />}

      {rightButtons?.length ? <RightButtons buttons={rightButtons} /> : null}
    </View>
  );
};

const AvatarSection: React.FC<{ title: string; onPress: () => void }> = ({
  title,
  onPress,
}) => (
  <View style={styles.avatarContainer}>
    <TouchableOpacity style={styles.avatar} onPress={onPress}>
      <Ionicons name='person-circle' size={60} color={COLORS.surface} />
    </TouchableOpacity>
    <View>
      <Text style={styles.welcomeText}>Welcome,</Text>
      <Text style={styles.title}>{title}</Text>
    </View>
  </View>
);

const RightButtons: React.FC<{ buttons: HeaderButton[] }> = ({ buttons }) => (
  <View style={styles.rightButtons}>
    {buttons.map((btn, index) => (
      <TouchableOpacity
        key={index}
        style={styles.iconButton}
        onPress={btn.onPress}
      >
        <Ionicons
          name={btn.icon}
          size={btn.size || 24}
          color={btn.color || COLORS.gradientStart}
        />
      </TouchableOpacity>
    ))}
  </View>
);

const HeaderSection: React.FC<{title: string}> = ({title}) => (
  <>
      <Text style={styles.header}>{title}</Text>
  </>
)

const styles = StyleSheet.create({
  container: {
    height: scale(80),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scale(16),
    borderBottomColor: COLORS.border,
  },
  backButton: {
    width: scale(40),
    height: scale(40),
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(8),
  },
  avatar: {
    width: scale(60),
    height: scale(60),
    alignItems: 'center',
    justifyContent: 'center',
  },
  welcomeText: {
    color: COLORS.inputBorder,
    ...TYPO.tiny,
  },
  title: {
    ...TYPO.body,
    fontWeight: '700',
    color: COLORS.white,
  },
  header: {
    ...TYPO.subheading,
    fontWeight: '700',
    color: COLORS.white,
  },
  rightButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    width: scale(60),
    height: scale(60),
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: scale(2),
  },
});

export default Header;

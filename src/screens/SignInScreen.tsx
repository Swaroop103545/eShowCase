import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation';
import { Input, Button, SocialLoginButton } from '../components';
import { COLORS } from '../helpers/colors';
import { TYPO } from '../helpers/typography';
import { scale } from '../helpers/scale';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useAppDispatch, useAppSelector } from '../store/hooks';

type SignInNav = StackNavigationProp<RootStackParamList, 'SignIn'>;

const SignInScreen = () => {
  const navigation = useNavigation<SignInNav>();
  const dispatch = useAppDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const storedUser = useAppSelector((state) => state.auth.user);

  const LoginSchema = Yup.object().shape({
    email: Yup.string()
      .email('Enter a valid Email')
      .required('Email is required'),
    password: Yup.string()
      .min(6, 'Password must be at least 6 characters')
      .required('Password is required'),
  });

  return (
    <ScrollView style={{ flex: 1, backgroundColor: COLORS.background }} contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Image source={require('../assets/icons/logo.png')} style={{alignSelf: 'center', marginBlock: scale(20)}} />
      <View style={styles.socialRow}>
        <SocialLoginButton type="facebook" onPress={() => { }} />
        <SocialLoginButton type="google" google onPress={() => { }} />
      </View>
      <View style={styles.orRow}>
        <View style={styles.line} />
        <Text style={styles.orText}>Or</Text>
        <View style={styles.line} />
      </View>

      <Formik
        initialValues={{ email: '', password: '' }}
        validationSchema={LoginSchema}
        onSubmit={(values, { setFieldError }) => {
          if (!storedUser || values.email !== storedUser.email || values.password !== storedUser.password) {
            setFieldError('email', 'Invalid credentials');
            setFieldError('password', 'Invalid credentials');
          } else {
            navigation.replace('Home');
          }
        }}
      >
        {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
          <>
            <Input
              value={values.email}
              onChangeText={handleChange('email')}
              placeholder="Email"
              error={touched.email ? errors.email : undefined}
            />
            <Input
              value={values.password}
              onChangeText={handleChange('password')}
              placeholder="Password"
              secureTextEntry={!showPassword}
              onIconPress={() => setShowPassword((v) => !v)}
              error={touched.password ? errors.password : undefined}
              style={{marginVertical: scale(8)}}
            />
            <TouchableOpacity style={styles.forgotRow}>
              <Text style={styles.forgot}>Forget Password?</Text>
            </TouchableOpacity>
            <Button title="Log In" onPress={handleSubmit} style={styles.loginBtn} variant="gradient" />
          </>
        )}
      </Formik>

      <View style={styles.bottomRow}>
        <Text style={styles.bottomText}>Don't have account? </Text>
        <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
          <Text style={styles.link}>Sign Up</Text>
        </TouchableOpacity>
      </View>
        <TouchableOpacity onPress={() => navigation.navigate('Home')}>
          <Text style={styles.link}>Guest</Text>
        </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: scale(24), justifyContent: 'center' },
  title: { fontSize: TYPO.heading.fontSize, fontWeight: '700', color: COLORS.surface, textAlign: 'center', marginLeft: scale(10) },
  subtitle: { fontSize: TYPO.subheading.fontSize, fontWeight: '300', color: COLORS.textSecondary, textAlign: 'center', marginLeft: scale(10), marginVertical: scale(18) },
  socialRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: scale(16) },
  orRow: { flexDirection: 'row', alignItems: 'center', marginBottom: scale(16) },
  line: { flex: 1, height: 1, backgroundColor: COLORS.border },
  orText: { fontSize: TYPO.small.fontSize, color: COLORS.textSecondary, marginHorizontal: scale(8) },
  forgotRow: { alignItems: 'flex-end', marginBottom: scale(16) },
  forgot: { fontSize: TYPO.small.fontSize, color: COLORS.textSecondary },
  loginBtn: { marginTop: scale(8), marginBottom: scale(16) },
  bottomRow: { flexDirection: 'row', justifyContent: 'center', marginTop: scale(8) },
  bottomText: { fontSize: TYPO.small.fontSize, color: COLORS.textSecondary },
  link: { ...TYPO.small, color: COLORS.primary, fontWeight: 'bold' },
});

export default SignInScreen;

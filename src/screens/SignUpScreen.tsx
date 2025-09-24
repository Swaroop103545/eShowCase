import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation';
import { Input, Button, SocialLoginButton } from '../components';
import { COLORS } from '../helpers/colors';
import { TYPO } from '../helpers/typography';
import { scale } from '../helpers/scale';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useAppDispatch } from '../store/hooks';
import { login } from '../store/authSlice';

type SignUpNav = StackNavigationProp<RootStackParamList, 'SignUp'>;

const SignUpScreen = () => {
  const navigation = useNavigation<SignUpNav>();
  const dispatch = useAppDispatch();
  const [showPassword, setShowPassword] = useState(false);

  const SignUpSchema = Yup.object().shape({
    name: Yup.string().required('Name is required'),
    email: Yup.string().email('Enter a valid Email').required('Email is required'),
    password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
    confirmPassword: Yup.string().oneOf([Yup.ref('password')], 'Passwords must match').required('Confirm Password is required'),
    agree: Yup.boolean().oneOf([true], 'You must agree to the terms'),
  });

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: COLORS.background }}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>Sign Up</Text>
      <Text style={styles.subTitle}>Create your account today and enjoy personalized offers.</Text>
      <View style={styles.socialRow}>
        <SocialLoginButton type="facebook" onPress={() => { }} />
        <SocialLoginButton type="google" onPress={() => { }} />
      </View>
      <View style={styles.orRow}>
        <View style={styles.line} />
        <Text style={styles.orText}>Or</Text>
        <View style={styles.line} />
      </View>

      <Formik
        initialValues={{ name: '', email: '', password: '', confirmPassword: '', agree: false }}
        validationSchema={SignUpSchema}
        onSubmit={(values) => {
          dispatch(
            login({
              name: values.name,
              email: values.email,
              password: values.password,
            })
          );
          navigation.replace('Home');
        }}
      >
        {({ handleChange, handleSubmit, values, errors, touched, setFieldValue }) => (
          <>
            <Input
              value={values.name}
              onChangeText={handleChange('name')}
              placeholder="Name"
              error={touched.name ? errors.name : undefined}
            />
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
            />
            <Input
              value={values.confirmPassword}
              onChangeText={handleChange('confirmPassword')}
              placeholder="Confirm Password"
              secureTextEntry={!showPassword}
              onIconPress={() => setShowPassword((v) => !v)}
              error={touched.confirmPassword ? errors.confirmPassword : undefined}
            />

            <View style={styles.checkboxRow}>
              <TouchableOpacity
                onPress={() => setFieldValue('agree', !values.agree)}
                style={styles.checkbox}
              >
                {values.agree && <View style={styles.checked} />}
              </TouchableOpacity>
              <Text style={styles.termsText}>
                I’m agree to The <Text style={styles.link}>Terms of Service</Text> and{' '}
                <Text style={styles.link}>Privacy Policy</Text>
              </Text>
            </View>
            {touched.agree && errors.agree && <Text style={styles.errorText}>{errors.agree}</Text>}

            <Button
              title="Create Account"
              onPress={handleSubmit}
              style={styles.signupBtn}
              variant="gradient"
            />
          </>
        )}
      </Formik>

      <View style={styles.bottomRow}>
        <Text style={styles.bottomText}>Do you have account? </Text>
        <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
          <Text style={styles.link}>Sign In</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: scale(24), justifyContent: 'center' },
  title: { fontSize: TYPO.heading.fontSize, fontWeight: '700', color: '#A020F0', textAlign: 'center', marginBottom: scale(8) },
  subTitle: { fontSize: TYPO.subheading.tiny, fontWeight: '300', color: COLORS.textSecondary, textAlign: 'center', marginLeft: scale(10), marginVertical: scale(18) },
  socialRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: scale(16) },
  orRow: { flexDirection: 'row', alignItems: 'center', marginBottom: scale(16) },
  line: { flex: 1, height: 1, backgroundColor: COLORS.border },
  orText: { fontSize: TYPO.small.fontSize, color: COLORS.textSecondary, marginHorizontal: scale(8) },
  checkboxRow: { flexDirection: 'row', alignItems: 'center', marginVertical: scale(8) },
  checkbox: { width: scale(20), height: scale(20), borderRadius: scale(10), borderWidth: 1.5, borderColor: COLORS.primary, alignItems: 'center', justifyContent: 'center', marginRight: scale(8), backgroundColor: COLORS.background },
  checked: { width: scale(12), height: scale(12), backgroundColor: COLORS.primary, borderRadius: scale(6) },
  termsText: { fontSize: TYPO.small.fontSize, color: COLORS.textSecondary, flex: 1, flexWrap: 'wrap' },
  link: { color: '#A020F0', fontWeight: 'bold' },
  errorText: { color: COLORS.error, fontSize: scale(12), marginBottom: scale(4), marginLeft: scale(4) },
  signupBtn: { marginTop: scale(8), marginBottom: scale(16) },
  bottomRow: { flexDirection: 'row', justifyContent: 'center', marginTop: scale(8) },
  bottomText: { fontSize: TYPO.small.fontSize, color: COLORS.textSecondary },
});

export default SignUpScreen;

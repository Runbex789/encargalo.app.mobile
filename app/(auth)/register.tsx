import { router } from 'expo-router';
import { Controller } from 'react-hook-form';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { HelperText, Text, TextInput } from 'react-native-paper';

import { ROUTES } from '../../constants/routes';
import { useRegister } from '../../features/auth/hooks/useRegister';

export default function RegisterScreen() {
  const { form, onSubmit, isLoading, serverError } = useRegister();
  const { control, formState: { errors } } = form;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.inner}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Logo placeholder */}
        <Text style={styles.logo}>🛵</Text>

        <Text variant="headlineMedium" style={styles.title}>
          Crea tu cuenta
        </Text>
        <Text variant="bodyMedium" style={styles.subtitle}>
          Regístrate para empezar a pedir
        </Text>

        {/* Nombre */}
        <Controller
          control={control}
          name="name"
          render={({ field: { onChange, onBlur, value } }) => (
            <View style={styles.fieldWrapper}>
              <TextInput
                mode="outlined"
                label="Nombre"
                autoCapitalize="words"
                autoComplete="name"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={!!errors.name}
                outlineColor="#d1d5db"
                activeOutlineColor="#fc6b2b"
                style={styles.input}
              />
              {errors.name && (
                <HelperText type="error" visible>
                  {errors.name.message}
                </HelperText>
              )}
            </View>
          )}
        />

        {/* Email */}
        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, onBlur, value } }) => (
            <View style={styles.fieldWrapper}>
              <TextInput
                mode="outlined"
                label="Email"
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={!!errors.email}
                outlineColor="#d1d5db"
                activeOutlineColor="#fc6b2b"
                style={styles.input}
              />
              {errors.email && (
                <HelperText type="error" visible>
                  {errors.email.message}
                </HelperText>
              )}
            </View>
          )}
        />

        {/* Teléfono */}
        <Controller
          control={control}
          name="phone"
          render={({ field: { onChange, onBlur, value } }) => (
            <View style={styles.fieldWrapper}>
              <TextInput
                mode="outlined"
                label="Teléfono"
                keyboardType="phone-pad"
                autoComplete="tel"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={!!errors.phone}
                outlineColor="#d1d5db"
                activeOutlineColor="#fc6b2b"
                style={styles.input}
              />
              {errors.phone && (
                <HelperText type="error" visible>
                  {errors.phone.message}
                </HelperText>
              )}
            </View>
          )}
        />

        {/* Contraseña */}
        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, onBlur, value } }) => (
            <View style={styles.fieldWrapper}>
              <TextInput
                mode="outlined"
                label="Contraseña"
                secureTextEntry
                autoComplete="new-password"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={!!errors.password}
                outlineColor="#d1d5db"
                activeOutlineColor="#fc6b2b"
                style={styles.input}
              />
              {errors.password && (
                <HelperText type="error" visible>
                  {errors.password.message}
                </HelperText>
              )}
            </View>
          )}
        />

        {/* Confirmar contraseña */}
        <Controller
          control={control}
          name="confirmPassword"
          render={({ field: { onChange, onBlur, value } }) => (
            <View style={styles.fieldWrapper}>
              <TextInput
                mode="outlined"
                label="Confirmar contraseña"
                secureTextEntry
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={!!errors.confirmPassword}
                outlineColor="#d1d5db"
                activeOutlineColor="#fc6b2b"
                style={styles.input}
              />
              {errors.confirmPassword && (
                <HelperText type="error" visible>
                  {errors.confirmPassword.message}
                </HelperText>
              )}
            </View>
          )}
        />

        {/* Server error */}
        {serverError && (
          <Text style={styles.serverError}>{serverError}</Text>
        )}

        {/* Submit button */}
        <TouchableOpacity
          style={[styles.primaryButton, isLoading && styles.primaryButtonDisabled]}
          onPress={onSubmit}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.primaryButtonText}>Crear cuenta</Text>
          )}
        </TouchableOpacity>

        {/* Sign in link */}
        <TouchableOpacity
          style={styles.linkContainer}
          onPress={() => router.push(ROUTES.SIGN_IN)}
        >
          <Text style={styles.linkText}>
            ¿Ya tienes cuenta?{' '}
            <Text style={styles.linkHighlight}>Inicia sesión</Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  inner: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
    justifyContent: 'center',
  },
  logo: {
    fontSize: 64,
    textAlign: 'center',
    marginBottom: 24,
  },
  title: {
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#111827',
    marginBottom: 8,
  },
  subtitle: {
    textAlign: 'center',
    color: '#6b7280',
    marginBottom: 32,
  },
  fieldWrapper: {
    marginBottom: 4,
  },
  input: {
    backgroundColor: '#fff',
  },
  serverError: {
    color: '#dc2626',
    textAlign: 'center',
    marginBottom: 12,
    fontSize: 14,
  },
  primaryButton: {
    backgroundColor: '#fc6b2b',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 24,
  },
  primaryButtonDisabled: {
    opacity: 0.7,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  linkContainer: {
    alignItems: 'center',
  },
  linkText: {
    color: '#6b7280',
    fontSize: 14,
  },
  linkHighlight: {
    color: '#fc6b2b',
    fontWeight: '600',
  },
});

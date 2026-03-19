import { router } from 'expo-router';
import { Controller } from 'react-hook-form';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { HelperText, Text, TextInput } from 'react-native-paper';

import { ROUTES } from '../../constants/routes';
import { useSignIn } from '../../features/auth/hooks/useSignIn';

export default function SignInScreen() {
  const { form, onSubmit, isLoading, serverError } = useSignIn();
  const { control, formState: { errors } } = form;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.inner}>
        {/* Logo placeholder */}
        <Text style={styles.logo}>🛵</Text>

        <Text variant="headlineMedium" style={styles.title}>
          ¡Bienvenido de nuevo!
        </Text>
        <Text variant="bodyMedium" style={styles.subtitle}>
          Inicia sesión para continuar
        </Text>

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

        {/* Password */}
        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, onBlur, value } }) => (
            <View style={styles.fieldWrapper}>
              <TextInput
                mode="outlined"
                label="Contraseña"
                secureTextEntry
                autoComplete="password"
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
            <Text style={styles.primaryButtonText}>Iniciar sesión</Text>
          )}
        </TouchableOpacity>

        {/* Register link */}
        <TouchableOpacity
          style={styles.linkContainer}
          onPress={() => router.push(ROUTES.REGISTER)}
        >
          <Text style={styles.linkText}>
            ¿No tienes cuenta?{' '}
            <Text style={styles.linkHighlight}>Regístrate</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  inner: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
    paddingBottom: 24,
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

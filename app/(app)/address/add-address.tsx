import { router } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import MapView from 'react-native-maps';
import { Divider, Text } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '../../../components/ui/Button';

const DEFAULT_REGION = {
  latitude: 4.60971,
  longitude: -74.08175,
  latitudeDelta: 0.005,
  longitudeDelta: 0.005,
};

export default function AddAddressScreen() {
  const insets = useSafeAreaInsets();

  const [alias, setAlias] = useState('');
  const [details, setDetails] = useState('');
  const [instructions, setInstructions] = useState('');

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={20} color="#111827" />
        </Pressable>
        <Text style={styles.headerTitle}>Agregar nueva dirección</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Mapa 230px */}
        <View style={styles.mapWrapper}>
          <MapView
            style={StyleSheet.absoluteFillObject}
            initialRegion={DEFAULT_REGION}
            showsUserLocation={false}
            showsMyLocationButton={false}
            showsCompass={false}
            showsTraffic={false}
            showsPointsOfInterest={false}
          />
        </View>

        {/* Dirección + botón Cambiar */}
        <View style={styles.addressSection}>
          <View style={styles.addressRow}>
            <View style={styles.addressTexts}>
              <Text style={styles.addressMain}>Selecciona tu ubicación</Text>
            </View>
            <Pressable style={styles.changeButton}>
              <Text style={styles.changeButtonText}>Cambiar</Text>
            </Pressable>
          </View>
        </View>

        <Divider />

        {/* Formulario */}
        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Nombre de la dirección</Text>
            <TextInput
              style={styles.input}
              placeholder="Mi casa"
              placeholderTextColor="#9CA3AF"
              value={alias}
              onChangeText={setAlias}
              maxLength={15}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Detalles</Text>
            <TextInput
              style={styles.input}
              placeholder="Casa de dos pisos con dos carros"
              placeholderTextColor="#9CA3AF"
              value={details}
              onChangeText={setDetails}
              maxLength={50}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              Instrucciones{' '}
              <Text style={styles.labelOptional}>(Opcional)</Text>
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Toca el timbre junto a la puerta"
              placeholderTextColor="#9CA3AF"
              value={instructions}
              onChangeText={setInstructions}
              maxLength={50}
            />
          </View>
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + 8 }]}>
        <Button label="Guardar dirección" onPress={() => router.back()} />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 12,
    gap: 12,
    backgroundColor: '#FFFFFF',
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#111827',
  },
  scroll: {
    flex: 1,
  },
  mapWrapper: {
    height: 230,
    width: '100%',
    overflow: 'hidden',
  },
  addressSection: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  addressTexts: {
    flex: 1,
  },
  addressMain: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },
  changeButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  changeButtonText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#374151',
  },
  form: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 16,
    gap: 16,
  },
  inputGroup: {
    gap: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },
  labelOptional: {
    color: '#9E9E9E',
    fontWeight: '400',
  },
  input: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#111827',
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    backgroundColor: '#FFFFFF',
  },
});

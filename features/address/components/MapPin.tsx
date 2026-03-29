import { Image, StyleSheet } from 'react-native';

export function MapPin() {
  return (
    <Image
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      source={require('../../../assets/images/EncargaloLocation.png')}
      style={styles.pin}
      resizeMode="contain"
    />
  );
}

const styles = StyleSheet.create({
  pin: {
    width: 56,
    height: 56,
  },
});

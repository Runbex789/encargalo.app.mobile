import { withAndroidManifest } from '@expo/config-plugins';
import type { ConfigContext, ExpoConfig } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => {
  return withAndroidManifest({ ...config }, (cfg) => {
    const application = cfg.modResults.manifest.application?.[0];
    if (!application) return cfg;

    if (!application['meta-data']) {
      application['meta-data'] = [];
    }

    // Eliminar entrada previa si existe para evitar duplicados
    application['meta-data'] = application['meta-data'].filter(
      (item) => item.$['android:name'] !== 'com.google.android.geo.API_KEY',
    );

    application['meta-data'].push({
      $: {
        'android:name': 'com.google.android.geo.API_KEY',
        'android:value': process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY ?? '',
      },
    });

    return cfg;
  });
};

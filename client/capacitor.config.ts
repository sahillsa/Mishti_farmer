import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.mishtifarmer.app',
  appName: 'Mishti Farmer',
  webDir: 'www',
  server: {
    androidScheme: 'https'
  }
};

export default config;

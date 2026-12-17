import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'it.mybilly.family',
  appName: 'MyBilly',
  webDir: 'dist',
  ios: {
    backgroundColor: '#FAF7F2',
    contentInset: 'automatic',
  },
};

export default config;

import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  // The bundle id is permanent once the app is first uploaded. Change it here,
  // then run `npx cap sync`, BEFORE creating the app in App Store Connect.
  appId: 'com.larkspurjunction.game',
  appName: 'Larkspur Junction',
  webDir: 'www',
  backgroundColor: '#bfdbe6',
  ios: { contentInset: 'never', scrollEnabled: false },
  android: { backgroundColor: '#bfdbe6' },
  plugins: {
    SplashScreen: { launchShowDuration: 900, launchAutoHide: true, backgroundColor: '#bfdbe6', showSpinner: false },
    // Android shows this small white star next to reminders (android/app/src/main/res/drawable-*/ic_stat_larkspur.png)
    LocalNotifications: { smallIcon: 'ic_stat_larkspur', iconColor: '#1F7A80' }
  }
};

export default config;

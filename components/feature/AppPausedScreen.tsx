import { Image, StyleSheet, Text, View } from 'react-native';

// Appletics en pause : l'app n'affiche que cet écran. Les comptes et données restent enregistrés.
export function AppPausedScreen() {
  return <View style={styles.screen}>
    <View style={styles.box}>
      <Image source={require('@/assets/images/appletics-icon.png')} style={styles.logo} accessibilityIgnoresInvertColors />
      <Text style={styles.title}>Appletics est en pause</Text>
      <Text style={styles.body}>L’application est actuellement inactive. Vos données restent enregistrées. Merci de votre confiance.</Text>
      <Text style={styles.other} lang="de">Appletics ist derzeit pausiert. Ihre Daten bleiben gespeichert.</Text>
      <Text style={styles.other} lang="it">Appletics è attualmente in pausa. I vostri dati restano salvati.</Text>
    </View>
  </View>;
}
const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: '#FFF7F2' },
  box: { width: '100%', maxWidth: 420, alignItems: 'center' },
  logo: { width: 80, height: 80, borderRadius: 18, marginBottom: 24 },
  title: { fontSize: 26, fontWeight: '800', color: '#0F172A', textAlign: 'center', marginBottom: 12 },
  body: { fontSize: 16, lineHeight: 24, color: '#475569', textAlign: 'center', marginBottom: 24 },
  other: { fontSize: 14, lineHeight: 21, color: '#94A3B8', textAlign: 'center', marginBottom: 6 },
});


import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, ActivityIndicator, TextInput } from 'react-native';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../src/services/firebase';
import DestinationCard from '../components/DestinationCard';
import { useI18n } from '../src/context/Localization';

export default function HomeScreen({ navigation }) {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const { t } = useI18n();



  useEffect(() => {
    (async () => {
      try {
        const snap = await getDocs(collection(db, 'destinations'));
        const data = snap.docs.map(d => ({ id: d.id, ...d.data() }));
        setDestinations(data);
      } catch (e) {
        console.error('Firestore error', e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handlePress = (destination) => navigation.navigate('Details', { destination });

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Travel App</Text>

        {/* Search Bar */}
        <TextInput
          style={styles.searchBar}
          placeholder="Search destinations..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />

        <Text style={styles.subtitle}>{t('popular')}</Text>

        {loading ? (
          <View style={styles.center}>
            <ActivityIndicator size="large" />
            <Text style={{ marginTop: 8 }}>Loading...</Text>
          </View>
        ) : (
          <View style={{ gap: 12 }}>
            {destinations
              .filter(d => d.title.toLowerCase().includes(searchQuery.toLowerCase()))
              .map((d) => (
                <DestinationCard key={d.id} destination={d} onPress={handlePress} />
              ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f9f9f9' },
  content: { padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 10 },
  subtitle: { marginTop: 15, fontSize: 18, fontWeight: '600', color: '#333', marginBottom: 10 },
  center: { alignItems: 'center', paddingVertical: 40 },
  searchBar: {
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
});

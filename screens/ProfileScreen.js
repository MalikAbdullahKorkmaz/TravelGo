
import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Image } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useI18n } from '../src/context/Localization';

const languages = [
  { code: 'en', label: 'English' },
  { code: 'tr', label: 'Türkçe' },
  { code: 'es', label: 'Español' },
  { code: 'id', label: 'Indonesia' },
  { code: 'zh', label: '中文' },
];

export default function ProfileScreen({ navigation }) {
  const { t, lang, setLang } = useI18n();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>{t('profile')}</Text>

        {/* User Info Section */}
        <View style={styles.userInfoContainer}>
          <Image
            source={{ uri: 'https://i.pravatar.cc/150?img=5' }} // Placeholder for user avatar
            style={styles.avatar}
          />
          <View>
            <Text style={styles.userName}>Malik Abdullah Korkmaz</Text>
            <Text style={styles.userEmail}>malik.korkmaz@example.com</Text>
          </View>
        </View>

        {/* Menu Items */}
        <View style={styles.menuContainer}>
          <ProfileMenuItem icon="calendar-check" label="My Bookings" onPress={() => alert('Navigate to My Bookings')} />
          <ProfileMenuItem icon="heart" label="Favorites" onPress={() => alert('Navigate to Favorites')} />
          <ProfileMenuItem icon="credit-card" label="Payment Methods" onPress={() => alert('Navigate to Payment Methods')} />
          <ProfileMenuItem icon="cog" label="Settings" onPress={() => alert('Navigate to Settings')} />
        </View>

        {/* Language Section */}
        <Text style={styles.subtitle}>{t('selectLanguage')}</Text>
        {languages.map(l => (
          <TouchableOpacity
            key={l.code}
            style={[styles.btn, lang === l.code && styles.btnActive]}
            onPress={() => setLang(l.code)}
          >
            <Text style={[styles.btnText, lang===l.code && styles.btnTextActive]}>{l.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const ProfileMenuItem = ({ icon, label, onPress }) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress}>
    <MaterialCommunityIcons name={icon} size={24} color="#007AFF" />
    <Text style={styles.menuItemText}>{label}</Text>
    <MaterialCommunityIcons name="chevron-right" size={24} color="#ccc" />
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  safe:{ flex:1, backgroundColor:'#f9f9f9' },
  container:{ padding:20 },
  title:{ fontSize:28, fontWeight:'bold', marginBottom: 20 },
  subtitle:{ marginTop:20, fontSize: 18, fontWeight: '600', color:'#333', marginBottom:8 },
  btn:{ padding:12, borderWidth:1, borderColor:'#eee', borderRadius:8, marginVertical:6 },
  btnActive:{ backgroundColor:'#fbc53122', borderColor:'#fbc531' },
  btnText:{ fontWeight:'600' },
  btnTextActive:{ color:'#b57f00' },

  // New styles for Profile Enhancement
  userInfoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginRight: 15,
    borderWidth: 2,
    borderColor: '#fbc531',
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  userEmail: {
    fontSize: 14,
    color: '#666',
  },
  menuContainer: {
    backgroundColor: '#fff',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
    marginBottom: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  menuItemText: {
    flex: 1,
    marginLeft: 15,
    fontSize: 16,
    color: '#333',
  },
});

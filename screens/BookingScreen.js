import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { useI18n } from '../src/context/Localization';

export default function BookingScreen({ route, navigation }) {
  const { t } = useI18n();
  const { item, type, destinationTitle } = route.params;

  const title = type === 'hotel' ? t('book_hotel') : t('book_car');
  const itemName = item.name || item.model;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.header}>{title}</Text>
        <Text style={styles.subHeader}>{itemName} - {destinationTitle}</Text>

        <View style={styles.form}>
          <Text style={styles.label}>Full Name</Text>
          <TextInput style={styles.input} placeholder="John Doe" />

          <Text style={styles.label}>Email Address</Text>
          <TextInput style={styles.input} placeholder="john.doe@example.com" keyboardType="email-address" />

          <Text style={styles.label}>Phone Number</Text>
          <TextInput style={styles.input} placeholder="+90 5XX XXX XX XX" keyboardType="phone-pad" />

          {type === 'hotel' && (
            <>
              <Text style={styles.label}>Check-in Date</Text>
              <TextInput style={styles.input} placeholder="YYYY-MM-DD" />
              <Text style={styles.label}>Check-out Date</Text>
              <TextInput style={styles.input} placeholder="YYYY-MM-DD" />
              <Text style={styles.label}>Number of Guests</Text>
              <TextInput style={styles.input} placeholder="2" keyboardType="numeric" />
            </>
          )}

          {type === 'car' && (
            <>
              <Text style={styles.label}>Pickup Date</Text>
              <TextInput style={styles.input} placeholder="YYYY-MM-DD" />
              <Text style={styles.label}>Return Date</Text>
              <TextInput style={styles.input} placeholder="YYYY-MM-DD" />
              <Text style={styles.label}>Pickup Location</Text>
              <TextInput style={styles.input} placeholder="Airport or City Center" />
            </>
          )}

          <TouchableOpacity style={styles.button} onPress={() => alert('Booking Confirmed! (Placeholder)')}>
            <Text style={styles.buttonText}>Confirm {title}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
  },
  subHeader: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  form: {
    backgroundColor: '#f9f9f9',
    padding: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 15,
    marginBottom: 5,
    color: '#333',
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    borderRadius: 5,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 30,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

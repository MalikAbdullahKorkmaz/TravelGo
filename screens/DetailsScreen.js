
import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView, SafeAreaView, FlatList, TouchableOpacity } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { mockHotels, mockCars } from '../mockData';
import { useI18n } from '../src/context/Localization';

export default function DetailsScreen({ route }) {
  const { destination } = route.params || {};
  const { t } = useI18n();
  const cityHotels = mockHotels[destination.title.replace(/ /g, '')] || [];
  const cityCars = mockCars[destination.title.replace(/ /g, '')] || [];

  if (!destination) return <SafeAreaView><Text>No data</Text></SafeAreaView>;

  return (
    <SafeAreaView style={{ flex:1, backgroundColor:'#fff' }}>
      <ScrollView contentContainerStyle={{ padding:16 }}>
        <Image source={destination.image} style={styles.image} />
        <Text style={styles.title}>{destination.title}</Text>
        <Text style={styles.country}>{t('country')}: {destination.country}</Text>
        <Text style={styles.price}>{t('price')}: ${destination.price}</Text>
        <Text style={styles.rating}>{t('rating')}: {destination.rating}</Text>
        <Text style={styles.descLabel}>{t('description')}</Text>
        <Text style={styles.desc}>{destination.description}</Text>

        {/* Hotel Listings Section */}
        <Text style={styles.sectionTitle}>{t('hotels_in')} {destination.title}</Text>
        <FlatList
          data={cityHotels}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.hotelCard} onPress={() => navigation.navigate('Booking', { item, type: 'hotel', destinationTitle: destination.title })}>
              <Image source={item.image} style={styles.hotelImage} />
              <Text style={styles.hotelName}>{item.name}</Text>
              <Text style={styles.hotelPrice}>${item.price} / {t('night')}</Text>
              <View style={styles.ratingContainer}>
                <Text style={styles.ratingText}>⭐ {item.rating}</Text>
              </View>
              <Text style={styles.hotelFeatures}>{item.features.join(', ')}</Text>
            </TouchableOpacity>
          )}
        />

        {/* Hotel Map Section */}
        <Text style={styles.sectionTitle}>{t('hotel_locations')}</Text>
        <View style={styles.mapContainer}>
          <MapView
            style={styles.map}
            initialRegion={{
              latitude: destination.coordinates.lat,
              longitude: destination.coordinates.lng,
              latitudeDelta: 0.1,
              longitudeDelta: 0.1,
            }}
          >
            {cityHotels.map((hotel) => (
              <Marker
                key={hotel.id}
                coordinate={hotel.coords}
                title={hotel.name}
                description={`$${hotel.price} - ${hotel.rating} Stars`}
              />
            ))}
          </MapView>
        </View>

        {/* Car Rental Section */}
        <Text style={styles.sectionTitle}>{t('car_rental')}</Text>
        <FlatList
          data={cityCars}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.carCard} onPress={() => navigation.navigate('Booking', { item, type: 'car', destinationTitle: destination.title })}>
              <Image source={item.image} style={styles.carImage} />
              <Text style={styles.carModel}>{item.model}</Text>
              <Text style={styles.carPrice}>${item.price} / {t('daily_rate')}</Text>
              <TouchableOpacity style={styles.selectButton} onPress={() => navigation.navigate('Booking', { item, type: 'car', destinationTitle: destination.title })}>
                <Text style={styles.selectButtonText}>{t('select')}</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          )}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  image:{ width:'100%', height:220, borderRadius:12 },
  title:{ marginTop:12, fontSize:22, fontWeight:'800' },
  country:{ marginTop:6, color:'#666' },
  price:{ marginTop:6, fontWeight:'700', color:'#27ae60' },
  rating:{ marginTop:4, color:'#f39c12' },
  descLabel:{ marginTop:12, fontWeight:'700' },
  desc:{ marginTop:6, lineHeight:20, color:'#333' },

  // New styles for Hotel Section
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
    paddingHorizontal: 16, // Use 16 to match ScrollView padding
  },
  hotelCard: {
    width: 200,
    marginHorizontal: 10,
    backgroundColor: '#fff',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  hotelImage: {
    width: '100%',
    height: 120,
  },
  hotelName: {
    fontSize: 16,
    fontWeight: 'bold',
    paddingHorizontal: 10,
    marginTop: 5,
  },
  hotelPrice: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '600',
    paddingHorizontal: 10,
    marginBottom: 5,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    marginBottom: 5,
  },
  ratingText: {
    fontSize: 14,
    color: '#FFC107',
    fontWeight: 'bold',
  },
  hotelFeatures: {
    fontSize: 12,
    color: '#666',
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  mapContainer: {
    height: 300,
    marginHorizontal: 0, // Map should span full width
    marginBottom: 20,
    borderRadius: 10,
    overflow: 'hidden',
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },

  // New styles for Car Rental Section
  carCard: {
    width: 180,
    marginHorizontal: 10,
    backgroundColor: '#fff',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    paddingBottom: 10,
  },
  carImage: {
    width: '100%',
    height: 100,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  carModel: {
    fontSize: 16,
    fontWeight: 'bold',
    paddingHorizontal: 10,
    marginTop: 5,
  },
  carPrice: {
    fontSize: 14,
    color: '#27ae60',
    fontWeight: '600',
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  selectButton: {
    backgroundColor: '#007AFF',
    padding: 8,
    marginHorizontal: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  selectButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
  image:{ width:'100%', height:220, borderRadius:12 },
  title:{ marginTop:12, fontSize:22, fontWeight:'800' },
  country:{ marginTop:6, color:'#666' },
  price:{ marginTop:6, fontWeight:'700', color:'#27ae60' },
  rating:{ marginTop:4, color:'#f39c12' },
  descLabel:{ marginTop:12, fontWeight:'700' },
  desc:{ marginTop:6, lineHeight:20, color:'#333' }
});

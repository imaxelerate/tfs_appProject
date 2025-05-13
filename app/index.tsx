import { useState } from 'react';
import { StyleSheet, Text, Modal, TouchableOpacity, View } from 'react-native';
import MapView, { Region } from 'react-native-maps';
import * as Location from 'expo-location';

import { BottomNavBar } from '~/components/BottomNavBar';
import { TopBar } from '~/components/TopBar';
import { FilterButton } from '~/components/map/FilterButton';
import { FilterModal } from '~/components/map/FilterModal';

export default function Index() {
  const [city, setCity] = useState<string>('Fetching...');
  const [showDialog, setShowDialog] = useState<boolean>(false);

  // omvänd geokodning för att hitta en stad
  const getCityFromCoordinates = async (latitude: number, longitude: number) => {
    try {
      // hämtar stad utifrån latitud och longitud
      const [location] = await Location.reverseGeocodeAsync({ latitude, longitude });
      // om den finns uppdatera annars meddela att den är okänd
      if (location && location.city) {
        setCity(location.city);
      } else {
        setCity('Unknown location');
      }
    } catch (error) {
      // hantering av error
      console.error('Error fetching city:', error);
      setCity('Error fetching city');
    }
  };

  // kalla på funktionen igen om användare byter region på kartan :)
  const handleRegionChange = (region: Region) => {
    getCityFromCoordinates(region.latitude, region.longitude);
  };

  return (
    <>
      <TopBar opacity={0.8} title={city}></TopBar>
      <FilterButton showDialog={showDialog} setShowDialog={setShowDialog} ></FilterButton>

      <FilterModal showDialog={showDialog} setShowDialog={setShowDialog} ></FilterModal>

      <View style={styles.container}>
        <MapView
          style={StyleSheet.absoluteFillObject}
          initialRegion={{
            latitude: -31.953512, 
            longitude: 115.857048,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
          onRegionChangeComplete={handleRegionChange}
          zoomEnabled={true}
          scrollEnabled={true}
        />
      </View>
      <BottomNavBar></BottomNavBar>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  }
});
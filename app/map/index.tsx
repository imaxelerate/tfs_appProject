import { useState, useMemo } from 'react';
import { StyleSheet, Text, Modal, TouchableOpacity, View } from 'react-native';
import MapView, { Marker, Region } from 'react-native-maps';
import * as Location from 'expo-location';

import { BottomNavBar } from '~/components/BottomNavBar';
import { TopBar } from '~/components/TopBar';
import { FilterButton } from '~/components/map/FilterButton';
import { FilterModal } from '~/components/map/FilterModal';

import { MapPin } from '~/components/map/MapPin';

import { FontAwesome6, FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';
import { ZoomButtons } from '~/components/map/ZoomButtons';
import { TemperatureButton } from '~/components/map/TemperatureButton'

type Pin = {
  id: number;
  latitude: number;
  longitude: number;
  icon?: React.ReactNode;
  title?: string;
  description?: string;
};

export default function Map() {
  const [city, setCity] = useState<string>('Fetching...');
  const [showDialog, setShowDialog] = useState<boolean>(false);

  const [region, setRegion] = useState<Region>({
    latitude: -31.953512,
    longitude: 115.857048,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  });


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
    setRegion(region);
    getCityFromCoordinates(region.latitude, region.longitude);
  };

  // funktion för att hantera zoom via knappar. 
  const handleZoom = (direction: 'in' | 'out') => {
    const zoomFactor = 0.5;
    setRegion((prevRegion) => {
      const newDelta = direction === 'in'
        ? prevRegion.latitudeDelta * zoomFactor
        : prevRegion.latitudeDelta / zoomFactor;

      return {
        ...prevRegion,
        latitudeDelta: newDelta,
        longitudeDelta: newDelta,
      };
    });
  };


  // Lista av olika pins utplacerade.
  const pins: Pin[] = [
    {
      id: 1,
      latitude: -32.93282,
      longitude: 117.17763,
      icon: <FontAwesome6 name='fire' size={24} color={'#BA1A1A'} />,
      title: 'Emergency',
      description: 'Bushfire'
    },
    {
      id: 2,
      latitude: -31.653,
      longitude: 116.666,
      icon: <FontAwesome6 name='fire' size={24} color={'#EB7C0E'} />,
      title: 'Warning',
      description: 'Bushfire'
    },
    {
      id: 3,
      latitude: -33.313602,
      longitude: 116.177785,
      icon: <FontAwesome6 name='fire' size={24} color={'#FFD500'} />,
      title: 'Caution',
      description: 'Bushfire'
    },
    {
      id: 4,
      latitude: -32.518309,
      longitude: 115.701784,
      icon: <MaterialCommunityIcons name='shark' size={32} color={'#f3f3f3'} />,
      title: 'Alert',
      description: 'Shark spotted'
    },
    {
      id: 5,
      latitude: -32.584487,
      longitude: 115.932326,
      icon: <FontAwesome5 name='car-crash' size={20} color={'#f3f3f3'} />,
      title: 'Alert',
      description: 'Traffic accident, road closed'
    }
  ];

  /*
  * Funktion för att gruppera pins som ligger nära varandra på kartan.
  * Tar in en lista av pins och den aktuella kartregionen.
  * Returnerar en lista av grupper bestående av pins.
  */
  const groupPins = (pins: Pin[], region: Region)  => {
    // Tröskelvärde för hur nära pins måste vara för att gruppera ihop (proportionellt mot zoomnivå)
    const thresholdDelta = region.latitudeDelta * 0.2;

    // Lista av grupper och set för att hålla koll på redan besökta pins (inga dubbletter)
    const groups: { latitude: number; longitude: number; pins: Pin[] }[] = [];
    const visited = new Set<number>();

    // Loopa över alla pins.
    for (let i = 0; i < pins.length; i++) {

      // Hoppa över pin om redan besökt.
      if (visited.has(i)) continue;

      // Skapa ny grupp med aktuell pin.
      let groupOfPins = [pins[i]];
      visited.add(i);


      // kö för att undvika att hamna i en nästlad loop
      const queue = [pins[i]];

      while(queue.length > 0) {
        // hämta nuvarande pin
        const currentPin = queue.pop()!

        for(let j = i + 1; j < pins.length; j++) {
          if (visited.has(j)) continue; 

          // hämta pin
          const targetPin = pins[j];

          // beräkna absoluta differensen mellan pinsen
          const latDiff = Math.abs(currentPin?.latitude - targetPin.latitude)
          const lonDiff = Math.abs(currentPin?.longitude - targetPin.longitude)

          // om differensen är mindre är tröskel lägg till och markera.
          if(latDiff < thresholdDelta && lonDiff < thresholdDelta) {
            groupOfPins.push(targetPin)
            queue.push(targetPin)
            visited.add(j)
          }
        }
      }
      
      // Beräkna medelvärdet av latitude och longitud av pinsen
      const { latitude: avgLat, longitude: avgLon } = groupOfPins.reduce(
        (acc, pin) => ({
          latitude: acc.latitude + pin.latitude,
          longitude: acc.longitude + pin.longitude,
        }),
        { latitude: 0, longitude: 0 }
      );

      // Beräkna medelvärdet genom att dela mängden pins
      const numPins = groupOfPins.length
    
      // lägg till i grupp
      groups.push({
        latitude: avgLat / numPins,
        longitude: avgLon / numPins,
        pins: groupOfPins,
      });
    }

    // Returnera listan av grupper
    return groups;
  }

  const pinsGroup = useMemo(() => groupPins(pins, region), [pins, region]);

  return (
    <>
      <TopBar opacity={0.8} title={city}></TopBar>
      <FilterButton showDialog={showDialog} setShowDialog={setShowDialog} ></FilterButton>

      <FilterModal showDialog={showDialog} setShowDialog={setShowDialog} ></FilterModal>
      <ZoomButtons onZoomIn={() => handleZoom('in')} onZoomOut={() => handleZoom('out')} />

      <TemperatureButton temperature={26} uv={8} />

      <View style={styles.container}>
        <MapView
          style={StyleSheet.absoluteFillObject}
          region={region}
          onRegionChangeComplete={handleRegionChange}
          zoomEnabled={true}
          scrollEnabled={true}
        >
          {pinsGroup.map((group, idx) => {
            if (group.pins.length === 1) {
              const pin = group.pins[0];
              return (
                <Marker
                  key={pin.id}
                  coordinate={{ latitude: pin.latitude, longitude: pin.longitude }}
                  title={pin.title}
                  description={pin.description}
                >
                  <MapPin icon={pin.icon} />
                </Marker>
              );
            } else {
              return (
                <Marker
                  key={`group-${idx}`}
                  coordinate={{ latitude: group.latitude, longitude: group.longitude }}
                  title={`${group.pins.length} alerts`}
                  description="Multiple alerts"
                >
                  <View style={styles.clusterPin}>
                    <FontAwesome6 name="location-pin" size={48} color="#1a1a1a" />
                    <View style={styles.iconContainer}>
                      <Text style={styles.clusterText}>{group.pins.length}</Text>
                    </View>
                  </View>
                </Marker>
              );
            }
          })}
        </MapView>
      </View>
      <BottomNavBar></BottomNavBar>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  clusterPin: {
    width: 64,
    height: 64,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    position: 'absolute',
    top: 4,
    width: 48,
    height: 48,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  clusterText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
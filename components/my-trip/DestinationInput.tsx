import React, { useEffect, useState } from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import Swipeable from 'react-native-gesture-handler';
import { FontAwesome } from '@expo/vector-icons';

import { database } from '~/utils/firebase';
import { ref, set,  onValue, off, remove } from 'firebase/database';


type Coordinates = {
  lat: number;
  lng: number;
};
type StartPoint = {
  id: string;
  name: string;
  coordinates: Coordinates;
  type: 'START'; 
};

type StopPoint = {
  id: string;
  name: string;
  coordinates: Coordinates;
  type: 'STOP'; 
};
const getRandomCoordinate = () => {
  const lat = (Math.random() * (90 - (-90)) + (-90)).toFixed(6);  // Random lat between -90 and 90
  const lng = (Math.random() * (180 - (-180)) + (-180)).toFixed(6); // Random lng between -180 and 180
  return { lat, lng };
};

const getRandomName = () => {
  const names = ['Point A', 'Point B', 'Point C', 'Point D', 'Point E'];
  return names[Math.floor(Math.random() * names.length)];
};

const deleteStartPoint = () => {
  const startRef = ref(database, '/destinations/tripData/startPosition');
  remove(startRef);
};

const editStartPoint = (id: string) => {
  console.log('Edit start point:', id);
  // nav logic 
};

const deleteStopPoint = () => {
  const stopRef = ref(database, '/destinations/tripData/endPosition');
  remove(stopRef);
};

const editStopPoint = (id: string) => {
  console.log('Edit stop point:', id);
  // nav logic
};


export const GeneratedData = () => {
  useEffect(() => {

    const generateAndSaveWaypoint = async () => {
      // Generate a single random waypoint
      const randomWaypoint = {
        id: `waypoint-${Date.now()}`,
        name: getRandomName(),
        coordinates: getRandomCoordinate(),
        type: 'POINT',
      };

      
      try {
        // Assuming '/destinations/waypoints' is the path you want to save to
        await set(ref(database, `/destinations/tripData/waypoints/${randomWaypoint.id}`), randomWaypoint);
        console.log('Waypoint successfully saved to database:', randomWaypoint);
      } catch (error) {
        console.error('Error saving waypoint:', error);
      }
    };

    generateAndSaveWaypoint(); // Call the async function to generate and save the waypoint

  }, []);

  return null; // You can return some UI or just leave it empty if it's only for generating data
};


export const StartInput = () => {
  const [startPoint, setStartPoint] = useState<StartPoint | null>(null);

  useEffect(() => {
    const startRef = ref(database, '/destinations/tripData/startPosition');

    const handleStart = (snapshot: any) => {
      const data = snapshot.val();
      if (data) {
        setStartPoint({ ...data, type: 'START' });
      } else {
        setStartPoint(null);
      }
    };

    onValue(startRef, handleStart);
    return () => off(startRef, 'value', handleStart);
  }, []);

  return (
    <View style={styles.destination_container}>
      <View style={styles.row}>
        <Text style={styles.text}>
          {startPoint ? startPoint.name : 'Set Start Point'}
        </Text>
        {startPoint && (
          <View style={styles.inlineActions}>
            <TouchableOpacity
              style={[styles.inlineButton, styles.edit]}
              onPress={() => editStartPoint(startPoint.id)}
            >
              <Text style={styles.buttonText}>Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.inlineButton, styles.delete]}
              onPress={deleteStartPoint}
            >
              <Text style={styles.buttonText}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
};



export const StopInput = () => {
  const [stopPoint, setStopPoint] = useState<StopPoint | null>(null);

  useEffect(() => {
    const stopRef = ref(database, '/destinations/tripData/endPosition');

    const handleStop = (snapshot: any) => {
      const data = snapshot.val();
      if (data) {
        setStopPoint({ ...data, type: 'STOP' });
      } else {
        setStopPoint(null);
      }
    };

    onValue(stopRef, handleStop);
    return () => off(stopRef, 'value', handleStop);
  }, []);

  return (
    <View style={styles.destination_container}>
      <View style={styles.row}>
        <Text style={styles.text}>
          {stopPoint ? stopPoint.name : 'Set Stop Point'}
        </Text>
        {stopPoint && (
          <View style={styles.inlineActions}>
            <TouchableOpacity
              style={[styles.inlineButton, styles.edit]}
              onPress={() => editStopPoint(stopPoint.id)}
            >
              <Text style={styles.buttonText}>Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.inlineButton, styles.delete]}
              onPress={deleteStopPoint}
            >
              <Text style={styles.buttonText}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  destination_container: {
    width: 336,
    padding: 16,
    marginVertical: 6,
    borderRadius: 16,
    backgroundColor: '#222',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  text: {
    color: '#fff',
    fontSize: 16,
    marginLeft: 10,
  },

  actionsContainer: {
    flexDirection: 'row',
    marginTop: 10,
  },
  actionButton: {
    marginRight: 12,
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 8,
  },

  actionText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  
  inlineActions: {
    flexDirection: 'row',
  },
  
  inlineButton: {
    marginLeft: 10,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  
  edit: {
    backgroundColor: 'blue',
  },
  
  delete: {
    backgroundColor: 'red',
  },
  
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
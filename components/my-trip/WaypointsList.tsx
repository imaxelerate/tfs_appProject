import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from 'react-native';
import { database } from '~/utils/firebase';
import { ref, onValue, remove, off } from 'firebase/database';

type Coordinates = {
  lat: number;
  lng: number;
};

type Waypoint = {
  id: string;
  name: string;
  coordinates: Coordinates;
  type: 'POINT';
};

export const WaypointList = () => {
  const [waypoints, setWaypoints] = useState<Waypoint[]>([]);

  useEffect(() => {
    const waypointsRef = ref(database, '/destinations/tripData/waypoints');

    const handleValue = (snapshot: any) => {
      const data = snapshot.val();
      if (data) {
        const formatted: Waypoint[] = Object.entries(data).map(([key, value]) => {
          const waypoint = value as Omit<Waypoint, 'id'>;
          return {
            id: key,
            ...waypoint,
            type: 'POINT',
          };
        });
        setWaypoints(formatted);
      } else {
        setWaypoints([]);
      }
    };

    onValue(waypointsRef, handleValue);

    return () => {
      off(waypointsRef, 'value', handleValue);
    };
  }, []);

  const deleteWaypoint = (id: string) => {
    const wpRef = ref(database, `/destinations/tripData/waypoints/${id}`);
    remove(wpRef);
  };

  const editWaypoint = (id: string) => {
    console.log('Edit waypoint:', id);
    // Your navigation/modal logic here
  };

  const renderItem = ({ item }: { item: Waypoint }) => (
    <View style={styles.row}>
      <TouchableOpacity
        style={styles.waypointInfo}
        onPress={() => editWaypoint(item.id)}
      >
        <Text style={styles.waypointText}>{item.name}</Text>
        <Text style={styles.coords}>
          {item.coordinates.lat}, {item.coordinates.lng}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.actionButton, { backgroundColor: 'blue' }]}
        onPress={() => editWaypoint(item.id)}
      >
        <Text style={styles.actionText}>Edit</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.actionButton, { backgroundColor: 'red' }]}
        onPress={() => deleteWaypoint(item.id)}
      >
        <Text style={styles.actionText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <FlatList
      data={waypoints}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      contentContainerStyle={{ paddingBottom: 16, paddingTop: 8 }}
    />
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 6,
    backgroundColor: '#222',
    borderRadius: 16,
    padding: 12,
  },
  waypointInfo: {
    flex: 1, // Takes all available space before buttons
  },
  waypointText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  coords: {
    color: '#ccc',
    fontSize: 12,
  },
  actionButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginLeft: 8,
  },
  actionText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
});

import React, { useEffect, useState, useRef } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, Animated, Easing } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { database } from '~/utils/firebase';
import { ref, onValue, remove, off } from 'firebase/database';
import { Colors } from 'react-native/Libraries/NewAppScreen';

type Coordinates = { lat: number; lng: number };
type Waypoint = { id: string; name: string; coordinates: Coordinates };

type RowProps = {
  waypoint: Waypoint;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
};

const CARD_HIDE_DELAY = 3000;

const WaypointRow = ({ waypoint, onEdit, onDelete }: RowProps) => {
  const [showActions, setShowActions] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const hideTimeout = useRef<number | null>(null);

  const showWithAnimation = () => {
    setShowActions(true);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 200,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();

    
    if (hideTimeout.current) clearTimeout(hideTimeout.current);
    hideTimeout.current = setTimeout(() => {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        easing: Easing.in(Easing.ease),
        useNativeDriver: true,
      }).start(() => setShowActions(false));
    }, CARD_HIDE_DELAY);
  };

  return (
    <View style={styles.rowContainer}>
      <View style={styles.timeline}>
        <Feather name="map-pin" size={18} color="#098FB5" />
        <View style={styles.line} />
      </View>

      <TouchableOpacity
        style={styles.card}
        onLongPress={showWithAnimation}
        activeOpacity={0.9}
      >
        <View style={styles.info}>
          <Text style={styles.waypointText}>{waypoint.name}</Text>
        </View>

        {showActions && (
          <Animated.View style={[styles.actionContainer, { opacity: fadeAnim }]}>            
            <TouchableOpacity
              style={[styles.actionButton]}
              onPress={() => onEdit(waypoint.id)}
            >
              <Feather name="edit-2" size={20} color="#fff" />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionButton]}
              onPress={() => onDelete(waypoint.id)}
            >
             <Feather name="trash-2" size={20} color="#fff" />
            </TouchableOpacity>
          </Animated.View>
        )}
      </TouchableOpacity>
    </View>
  );
};

const AddRow = ({ onAdd }: { onAdd: () => void }) => (
  <View style={styles.rowContainer}>
    <View style={styles.timeline}>
      <Feather name="plus-circle" size={20} color="#60a5fa" />
    </View>

    <TouchableOpacity style={[styles.card, styles.addCard]} onPress={onAdd}>
      <Text style={styles.addText}>Add destination</Text>
    </TouchableOpacity>
  </View>
);

export default function Waypoints() {
  const [waypoints, setWaypoints] = useState<Waypoint[]>([]);

  useEffect(() => {
    const wpRef = ref(database, '/destinations/tripData/waypoints');
    const cb = (snap: any) => {
      const d = snap.val();
      if (!d) return setWaypoints([]);
      setWaypoints(Object.entries(d).map(([id, v]: any) => ({ id, ...v })));
    };
    onValue(wpRef, cb);
    return () => off(wpRef, 'value', cb);
  }, []);

  const editWaypoint = (id: string) => console.log('edit', id);
  const deleteWaypoint = (id: string) =>
    remove(ref(database, `/destinations/tripData/waypoints/${id}`));
  const addWaypoint = () => console.log('add');

  return (
    <View style={{ padding: 16 }}>
      <FlatList
        data={waypoints}
        keyExtractor={(w) => w.id}
        renderItem={({ item }) => (
          <WaypointRow
            waypoint={item}
            onEdit={editWaypoint}
            onDelete={deleteWaypoint}
          />
        )}
        scrollIndicatorInsets={{ right: 1 }}
      />
      <AddRow onAdd={addWaypoint} />
    </View>
  );
}

const styles = StyleSheet.create({
  rowContainer: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 14 },
  timeline: {
    width: 32,
    alignItems: 'center',
  },
  line: {
    position: 'absolute',
    top: 18,
    left: 15,
    width: 2,
    bottom: -14,
    backgroundColor: '#9ca3af',
  },
  card: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#222',
    borderTopRightRadius: 16,
    borderBottomRightRadius: 16,
    padding: 12,
  },
  info: { flex: 1 },
  waypointText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  actionContainer: { flexDirection: 'row' },
  actionButton: { paddingVertical: 0, paddingHorizontal: 12, marginLeft: 10 },
  addCard: { backgroundColor: '#111827', justifyContent: 'center', alignItems: 'center' },
  addText: { color: '#60a5fa', fontWeight: '600' },
});

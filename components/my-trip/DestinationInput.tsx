import React, { useEffect, useState, useRef } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, Animated, Easing } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { database } from '~/utils/firebase';
import { ref, set,  onValue, off, remove, DataSnapshot } from 'firebase/database';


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

const CARD_HIDE_DELAY = 3000;


export const StartInput = () => {
  const [startPoint, setStartPoint] = useState<StartPoint | null>(null);
  const [showActions, setShowActions] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const hideTimeout = useRef<number | null>(null);

  useEffect(() => {
    const startRef = ref(database, '/destinations/tripData/startPosition');

    const handleStart = (snapshot: DataSnapshot) => {
      const data = snapshot.val();
      if (data) setStartPoint({ id: snapshot.key, ...data, type: 'START' });
      else setStartPoint(null);
    };

    onValue(startRef, handleStart);
    return () => off(startRef, 'value', handleStart);
  }, []);

  const editStartPoint = (id: string) => {
    console.log('Edit start point:', id);
  };

  const deleteStartPoint = () => {
    const startRef = ref(database, '/destinations/tripData/startPosition');
    remove(startRef);
  };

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
    <View style={styles.destination_container}>
      <TouchableOpacity
        activeOpacity={0.9}
        onLongPress={showWithAnimation}
        style={styles.row}
      >
        <Text style={styles.text}>
          {startPoint ? startPoint.name : 'Set Start Point'}
        </Text>
        {startPoint && showActions && (
          <Animated.View style={[styles.inlineActions, { opacity: fadeAnim }]}>
            <TouchableOpacity
              style={[styles.actionButton]}
              onPress={() => editStartPoint(startPoint.id)}
            >
               <Feather name="edit-2" size={20} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionButton]}
              onPress={deleteStartPoint}
            >
             <Feather name="trash-2" size={20} color="#fff" />
            </TouchableOpacity>
          </Animated.View>
        )}
      </TouchableOpacity>
    </View>
  );
};



export const StopInput = () => {
  const [stopPoint, setStopPoint] = useState<StopPoint | null>(null);
  const [showActions, setShowActions] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const hideTimeout = useRef<number | null>(null);

  useEffect(() => {
    const stopRef = ref(database, '/destinations/tripData/endPosition');

    const handleStop = (snapshot: DataSnapshot) => {
    const data = snapshot.val();
    if (data) setStopPoint({ id: snapshot.key, ...data, type: 'STOP' });
    else setStopPoint(null);
  };

  onValue(stopRef, handleStop);
  return () => off(stopRef, 'value', handleStop);
}, []);

  const editStopPoint = (id: string) => {
    console.log('Edit stop point:', id);
  };

  const deleteStopPoint = () => {
    const stopRef = ref(database, '/destinations/tripData/endPosition');
    remove(stopRef);
  };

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
    <View style={styles.destination_container}>
      <TouchableOpacity
        activeOpacity={0.9}
        onLongPress={showWithAnimation}
        style={styles.row}
      >
        <Text style={styles.text}>
          {stopPoint ? stopPoint.name : 'Set Stop Point'}
        </Text>
        {stopPoint && showActions && (
          <Animated.View style={[styles.inlineActions, { opacity: fadeAnim }]}>
            <TouchableOpacity
              style={[styles.actionButton]}
              onPress={() => editStopPoint(stopPoint.id)}
            >
               <Feather name="edit-2" size={20} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionButton]}
              onPress={deleteStopPoint}
            >
              <Feather name="trash-2" size={20} color="#fff" />
            </TouchableOpacity>
          </Animated.View>
        )}
      </TouchableOpacity>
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
    paddingVertical: 8,  
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  actionButton: { paddingVertical: 0, paddingHorizontal: 12, marginLeft: 10 },
  text: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});

import { getDatabase, ref, remove, update, onValue } from 'firebase/database';
import { database } from '~/utils/firebase';


export const deletePosition = (type: 'startPosition' | 'stopPosition') => {
    return remove(ref(database, `destinations/tripData/${type}`));
};

export const updatePosition = (
    type: 'startPosition' | 'stopPosition',
    data: { name: string; coordinates: { lat: number; lng: number } }
  ) => {
    return update(ref(database, `destinations/tripData/${type}`), data);
  };
  
  export const deleteWaypoint = (waypointId: string) => {
    return remove(ref(database, `destinations/tripData/waypoints/${waypointId}`));
  };
  
  export const updateWaypoint = (
    waypointId: string,
    data: { name: string; coordinates: { lat: number; lng: number } }
  ) => {
    return update(ref(database, `destinations/tripData/waypoints/${waypointId}`), data);
  };




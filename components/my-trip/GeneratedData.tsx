import { ref, set } from "firebase/database";
import { useEffect } from "react";
import { database } from "~/utils/firebase";

const getRandomCoordinate = () => {
  const lat = (Math.random() * (90 - (-90)) + (-90)).toFixed(6);  // Random lat between -90 and 90
  const lng = (Math.random() * (180 - (-180)) + (-180)).toFixed(6); // Random lng between -180 and 180
  return { lat, lng };
};

const getRandomName = () => {
  const names = ['Point A', 'Point B', 'Point C', 'Point D', 'Point E'];
  return names[Math.floor(Math.random() * names.length)];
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
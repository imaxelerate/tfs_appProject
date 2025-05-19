import { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { FontAwesome, FontAwesome6, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

type LocationProps = {
  locationIcon: React.ReactNode;   
  location: string;                
  postedAgo: string;          
  state: string;                   
  risk: string;                    
  riskIcon: React.ReactNode;  
}

export const Location = ({
  locationIcon,
  location,
  postedAgo,
  state,
  risk,
  riskIcon,
}: LocationProps) => (
  <View style={styles.post}>
    {/* left & right columns */}
    <View style={styles.row}>
      {/* ─────────────── Left column ─────────────── */}
      <View style={styles.leftCol}>
        {/* ① location row */}
        <View style={styles.locationRow}>
          {locationIcon}
          <Text style={styles.locationTxt}>{location}</Text>
        </View>

        {/* ② time */}
        <Text style={styles.timeTxt}>{postedAgo}</Text>

        {/* ③ state */}
        <Text style={styles.stateTxt}>{state}</Text>

        {/* ④ risk */}
        <Text style={styles.riskTxt}>{risk}</Text>
      </View>

      {/* ─────────────── Right column ─────────────── */}
      <View style={styles.rightCol}>{riskIcon}</View>
    </View>
  </View>
);

export const TripWarnings = () => {

    const posts = [

        {
            locationIcon: <FontAwesome6 name="location-dot" size={24} color="#f3f3f3" />,
            location: 'Coogee Beach',
            postedAgo: '2h',
            state: 'Warning',
            risk: 'Bushfire',
            riskIcon: <Ionicons name="flame" size={40} color="#EB7C0E" />,
        },
        {
            locationIcon: <FontAwesome6 name="location-dot" size={24} color="#f3f3f3" />,
            location: 'Perth',
            postedAgo: '30m',
            state: 'Alert',
            risk: 'Shark',
            riskIcon: <MaterialCommunityIcons name="shark" size={40} color="#098FB5"
  />,
        },
        {
            locationIcon: <FontAwesome6 name="location-dot" size={24} color="#f3f3f3" />,
            location: 'Bunburry',
            postedAgo: '12h',
            state: 'Emergency',
            risk: 'Bushfire',
            riskIcon: <Ionicons name="flame" size={40} color="#BA1A1A" />,
        },
        
        
    ];

    return (
        <FlatList 
            data={posts}
            keyExtractor={(item, index) => `${item.location}-${index}`}
            renderItem={({ item }) => <Location {...item} />}
            style={styles.container}
            contentContainerStyle={{ paddingBottom: 200, gap: 16}}
            showsVerticalScrollIndicator={false}
        />
    );
};

const styles = StyleSheet.create({
  container: {


  },
  post: {
    padding: 16,
    borderRadius: 16,
    width: 336,
    backgroundColor: '#313131',
    gap: 12,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  /* Left column takes remaining space */
  leftCol: {
    flex: 1,
  },

  /* Right column only as wide as icon */
  rightCol: {
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingLeft: 12,
  },

  /* small gap between icon and text */
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },

  locationTxt: { color: '#fff', fontSize: 16, fontWeight: '600' },
  timeTxt:     { color: '#bbb', fontSize: 14, marginBottom: 2 },
  stateTxt:    { color: '#ffb100', fontSize: 14, marginBottom: 2 },
  riskTxt:     { color: '#ff5b5b', fontSize: 16, fontWeight: '700' },
});
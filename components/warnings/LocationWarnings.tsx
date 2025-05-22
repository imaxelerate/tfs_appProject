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

export interface WarningData {
  location: string;
  postedAgo: string;
  state: string;
  risk: string;
  riskIconType: string;
}
type LocationWarningsProps = {
  warnings: WarningData[];
};

// Give the right icon for push notifications
const getRiskIcon = (type: string) => {
  switch(type.toLowerCase()) {
    case 'bushfire':
      return <Ionicons name="flame" size={40} color="#EB7C0E" />;
    case 'shark':
      return <MaterialCommunityIcons name="shark" size={40} color="#098FB5" />;
    case 'emergency':
      return <Ionicons name="flame" size={40} color="#BA1A1A" />;
    default:
      return <Ionicons name="alert-circle" size={40} color="#fff" />;
  }
};

// Location component UI card for warnings
export const Location = ({
  locationIcon,
  location,
  postedAgo,
  state,
  risk,
  riskIcon,
}: LocationProps) => (
  <View style={styles.post}>
    <View style={styles.row}>
      <View style={styles.leftCol}>
        <View style={styles.locationRow}>
          {locationIcon}
          <Text style={styles.locationTxt}>{location}</Text>
        </View>
        <Text style={styles.timeTxt}>{postedAgo}</Text>
        <Text style={styles.stateTxt}>{state}</Text>
        <Text style={styles.riskTxt}>{risk}</Text>
      </View>
      <View style={styles.rightCol}>{riskIcon}</View>
    </View>
  </View>
);

// Dummy data for demo
export const dummyData: WarningData[] = [
  {
    location: 'Perth',
    postedAgo: '2h',
    state: 'Warning',
    risk: 'Storm',
    riskIconType: '',
  },
  {
    location: 'Coogee Beach',
    postedAgo: '30m',
    state: 'Alert',
    risk: 'Shark',
    riskIconType: 'shark',
  },
  {
    location: 'Wellard',
    postedAgo: '12h',
    state: 'Emergency',
    risk: 'Bushfire',
    riskIconType: 'bushfire',
  },
];

// Create a list of warnings
export const LocationWarnings = ({ warnings }: LocationWarningsProps) => {
  return (
    <FlatList
      data={warnings}
      keyExtractor={(item, index) => `${item.location}-${index}`}
      renderItem={({ item }) => (
        <Location
          locationIcon={<FontAwesome6 name="location-dot" size={24} color="#f3f3f3" />}
          location={item.location}
          postedAgo={item.postedAgo}
          state={item.state}
          risk={item.risk}
          riskIcon={getRiskIcon(item.riskIconType)}
        />
      )}
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 200, gap: 16 }}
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

  leftCol: {
    flex: 1,
  },

  rightCol: {
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingLeft: 12,
  },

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
import { StyleSheet, View, KeyboardAvoidingView, Platform } from 'react-native';
import { BottomNavBar } from '~/components/BottomNavBar';
import { TopBar } from '~/components/TopBar';
import { StartInput, StopInput } from '~/components/my-trip/DestinationInput';
import { WaypointList } from '~/components/my-trip/WaypointsList';

export default function MyTrip() {
  return (
    <>
      <TopBar opacity={1} title="My Trip" />

      <KeyboardAvoidingView
        style={styles.container}
      >
        <View style={styles.sectionTopp}>
          <StartInput />
        </View>

        <View style={styles.listContainer}>
          <WaypointList />
        </View>

        <View style={styles.sectionBottom}>
          <StopInput />
        </View>
      </KeyboardAvoidingView>

      <BottomNavBar />
    </>
  );
}


const styles = StyleSheet.create({
    container: {
      paddingVertical: 100,
      flex: 1,
      alignItems: 'center',
      backgroundColor: '#1a1a1a',

    },
    sectionTopp: {
      paddingTop: 30,
      backgroundColor: '1a1a1a',
    },
    listContainer: {
      flex: 1, 
      width: 336,
      backgroundColor: '1a1a1a',
      margin:0,
      padding:0,
    },

    sectionBottom: {
      paddingBottom: 100,
      backgroundColor: '1a1a1a',
    },
  });
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

type TopBarProps = {
    title?: string,
    opacity?: number;
    canGoBack?: boolean;
};

export const TopBar = ({ title, opacity = 1, canGoBack = false }: TopBarProps) => {
  const router = useRouter();

  return (
    <View style={[styles.container, { opacity }]}>

      {canGoBack && (
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color="#fff" />
        </TouchableOpacity>
      )}
      <Text style={styles.topBarTitle}>{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    alignContent: 'center',
    backgroundColor: '#313131',
    top: 80,
    left: '50%',
    transform: [{ translateX: -168 }],
    elevation: 10,
    zIndex: 50,
    height: 48,
    width: 336,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },

  backButton: {
    position: 'absolute',
    left: 16,
  },

  topBarTitle: {
    color: '#f3f3f3',
    fontSize: 24,
    fontWeight: 'medium',
  },
});

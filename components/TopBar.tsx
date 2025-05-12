import { View, Text, StyleSheet } from 'react-native';

type TopBarProps = {
    title?: string,
    opacity?: number;
};

export const TopBar = ({ opacity = 1, title}: TopBarProps) => {
  return (
    <View style={[styles.container, { opacity }]}>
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
  topBarTitle: {
    color: '#f3f3f3',
    fontSize: 24,
    fontWeight: 'medium',
  },
});

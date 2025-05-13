import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

type BottomFadeProps = {};

export const BottomFade = ({}: BottomFadeProps) => {
    return (
        <LinearGradient
            colors={['#28282880', '#D5D5D55']}
            style={styles.fadeContainer}
        />
    );
};

const styles = StyleSheet.create({
    fadeContainer: {
        width: '100%',
        height: 170,
        position: 'absolute',
        bottom: 0,
        opacity: 0.5,
    },
});

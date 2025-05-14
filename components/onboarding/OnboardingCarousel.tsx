import { View, Text, StyleSheet, Image, Dimensions } from 'react-native';

type OnboardingCarouselProps = {
    title: string;
    description: string;
    image: any;
    isActive: boolean;
};

export const OnboardingCarousel = ({ title, description, image, isActive }: OnboardingCarouselProps) => {
    return (
        <View style={styles.container}>
            <Image source={image} style={styles.image} />
            <View style={styles.textContainer}>
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.description}>{description}</Text>
            </View>
            <View style={styles.pagination}>
                <View style={[styles.dot, isActive && styles.activeDot]} />
                <View style={styles.dot} />
                <View style={styles.dot} />
                <View style={styles.dot} />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: 336,
        height: 394,
        borderRadius: 16,
        overflow: 'hidden',
        justifyContent: 'flex-end',
        marginBottom: 24,
        marginTop: 24,
    },
    image: {
        position: 'absolute',
        width: 336,
        height: 336,
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        borderRadius: 16,
    },
    textContainer: {
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        width: '100%',
        padding: 16,
        borderRadius: 12,
    },
    title: {
        color: '#f3f3f3',
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 8,
        textAlign: 'center'
    },
    description: {
        color: '#f3f3f3',
        fontSize: 16,
        textAlign: 'center'
    },
    pagination: {
        flexDirection: 'row',
        alignSelf: 'center',
        marginTop: 16,
    },
    dot: {
        width: 16,
        height: 16,
        borderRadius: '50%',
        backgroundColor: '#f3f3f3',
        marginHorizontal: 6,
    },
    activeDot: {
        backgroundColor: '#1ABA87',
    },
});

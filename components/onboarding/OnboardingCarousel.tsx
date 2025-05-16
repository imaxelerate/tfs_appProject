import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

type CarouselItem = {
    title:string;
    description: string;
    image: any;
}

type OnboardingCarouselProps = {
    items: CarouselItem[];
    interval?: number;
};

export const OnboardingCarousel = ({ items, interval, }: OnboardingCarouselProps) => {
    const [currentIndex, setCurrentIndex] = useState<number>(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % items.length)
        }, interval)
        return () => clearInterval(timer);
    }, [interval, items.length]);

    const { title, description, image } = items[currentIndex];


    return (
        <>
            <View style={styles.container}>
                <Image source={image} style={styles.image} />
                <View style={styles.textContainer}>
                    <Text style={styles.title}>{title}</Text>
                    <Text style={styles.description}>{description}</Text>
                </View>
            </View>
            <View style={styles.pagination}>
            {items.map((_, index) => (
                    <View
                        key={index}
                        style={[
                            styles.dot,
                            currentIndex === index && styles.activeDot,
                        ]}
                    />
                ))}
            </View>
        </>
    );
};

const styles = StyleSheet.create({
    container: {
        width: 336,
        height: 336,
        borderRadius: 16,
        overflow: 'hidden',
        justifyContent: 'flex-end',
        marginTop: 48,
    },
    image: {
        position: 'relative',
        width: 336,
        height: 336,
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        borderRadius: 16,
    },
    textContainer: {
        position: 'absolute',
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        width: '100%',
        padding: 16,
        borderRadius: 12,
        bottom: 0,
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
        marginTop: 32,
        marginBottom: 32,
    },
    dot: {
        width: 30,
        height: 30,
        borderRadius: '50%',
        backgroundColor: '#f3f3f3',
        marginHorizontal: 6,
    },
    activeDot: {
        backgroundColor: '#1ABA87',
    },
});

import { StyleSheet, View, Text } from 'react-native';

import { BgSvg } from '~/components/BgSvg';
import { OnboardingButton } from '~/components/onboarding/OnboardingButton';
import { OnboardingCarousel } from '~/components/onboarding/OnboardingCarousel';
import { AppTitle} from '~/components/AppTitle';

export default function Onboarding() {

    const carouselItems = [
        {
            title: 'Stay aWAre of hazards',
            description: 'Stay one step ahead. Get real-time alerts for hazards near you.',
            image: require('~/assets/carousel.png'),
        },
        {
            title: 'Navigate safely',
            description: 'Be aWAre that your route is safe. aWAre always keeps you updated.',
            image: require('~/assets/carousel2.png'),
        },
        {
            title: 'Be aWAre of kangarooos',
            description: 'Do not mess with the kangaroos, or they will punch yaaa',
            image: require('~/assets/carousel3.png'),
        },
        {
            title: 'Explore confidently',
            description: 'Know that your surroundings are safe. Always stay aWAre.',
            image: require('~/assets/carousel4.png'),
        },
    ];

    return (
        <View style={styles.container}>
            <BgSvg />
            <AppTitle />
            <OnboardingCarousel
                items={carouselItems}
                interval={3000}
            />            
            <OnboardingButton
                label={'Login'}
                path="/onboarding/login"
                color={'#1ABA87'}
            />
            <Text style={styles.orText}>or</Text>
            <OnboardingButton
                label={'Register'}
                path="/onboarding/register"
                color={'#D29404'}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#1a1a1a',
    },
    orText: {
        color: '#f3f3f3',
        fontSize: 16,
        marginTop: 8,
        marginBottom: 8,
        fontWeight: 600,
    }
});

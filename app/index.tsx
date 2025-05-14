import { Redirect } from "expo-router";

const Index = () => {
	return <Redirect href="/onboarding" />;
};
export default Index;

/*import { BgSvg } from '~/components/BgSvg';
import { OnboardingButton } from '~/components/onboarding/OnboardingButton';
import { OnboardingCarousel } from '~/components/onboarding/OnboardingCarousel';
import { AppTitle} from '~/components/AppTitle';

export default function Onboarding() {
    return (
        <View style={styles.container}>
            <BgSvg />
            <AppTitle />
            <OnboardingCarousel
                title="Stay alert for hazards"
                description="Stay one step ahead. Get real-time alerts for hazards near you."
                image={require('~/assets/carousel.png')}
                isActive={true}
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
});*/

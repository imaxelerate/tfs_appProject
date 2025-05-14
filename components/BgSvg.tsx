import { StyleSheet, View } from 'react-native';
import Svg, { Rect, Path } from 'react-native-svg';

export const BgSvg = () => {
    return (
        <View style={styles.backgroundContainer}>
            <Svg viewBox="0 0 540 960" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
                <Rect x="0" y="0" width="540" height="960" fill="#1a1a1a" />
                <Path d="M0 444L77 359L154 484L231 431L309 410L386 376L463 471L540 356L540 961L463 961L386 961L309 961L231 961L154 961L77 961L0 961Z" fill="#098fb5" />
                <Path d="M0 579L77 520L154 550L231 483L309 511L386 470L463 574L540 612L540 961L463 961L386 961L309 961L231 961L154 961L77 961L0 961Z" fill="#0c84a8" />
                <Path d="M0 700L77 651L154 590L231 706L309 584L386 669L463 602L540 714L540 961L463 961L386 961L309 961L231 961L154 961L77 961L0 961Z" fill="#0e7a9b" />
                <Path d="M0 723L77 794L154 718L231 800L309 796L386 724L463 684L540 772L540 961L463 961L386 961L309 961L231 961L154 961L77 961L0 961Z" fill="#0f708e" />
                <Path d="M0 902L77 781L154 859L231 852L309 858L386 890L463 812L540 803L540 961L463 961L386 961L309 961L231 961L154 961L77 961L0 961Z" fill="#106681" />
            </Svg>
        </View>
    );
};

const styles = StyleSheet.create({
    backgroundContainer: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        zIndex: 0,
        left: 0,
        top: 0,
    },
});

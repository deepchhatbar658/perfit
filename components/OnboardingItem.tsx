import { Colors } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { Easing, FadeInDown, useAnimatedStyle, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated';

export interface OnboardingData {
    id: string;
    title: string;
    description: string;
    icon: keyof typeof Ionicons.glyphMap;
    color: string;
}

interface OnboardingItemProps {
    item: OnboardingData;
}

export default function OnboardingItem({ item }: OnboardingItemProps) {
    const { width } = useWindowDimensions();

    // Continuous animation for the icon
    const scale = useSharedValue(1);

    React.useEffect(() => {
        scale.value = withRepeat(
            withSequence(
                withTiming(1.1, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
                withTiming(1, { duration: 1500, easing: Easing.inOut(Easing.ease) })
            ),
            -1,
            true
        );
    }, []);

    const animatedIconStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }));

    return (
        <View style={[styles.container, { width }]}>
            <View style={styles.contentContainer}>
                <Animated.View
                    entering={FadeInDown.delay(300).springify()}
                    style={[styles.iconContainer, animatedIconStyle]}
                >
                    <Ionicons name={item.icon} size={120} color={item.color} />
                    <View style={[styles.glow, { shadowColor: item.color }]} />
                </Animated.View>

                <View style={styles.textContainer}>
                    <Animated.Text
                        entering={FadeInDown.delay(500).duration(800)}
                        style={[styles.title, { color: Colors.dark.text }]}
                    >
                        {item.title}
                    </Animated.Text>
                    <Animated.Text
                        entering={FadeInDown.delay(700).duration(800)}
                        style={[styles.description, { color: Colors.dark.lightGrey }]}
                    >
                        {item.description}
                    </Animated.Text>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    contentContainer: {
        flex: 0.7,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
    },
    iconContainer: {
        marginBottom: 60,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
    },
    glow: {
        position: 'absolute',
        width: 100,
        height: 100,
        borderRadius: 50,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 40,
        elevation: 20,
        zIndex: -1,
    },
    textContainer: {
        alignItems: 'center',
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        textAlign: 'center',
        marginBottom: 16,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    description: {
        fontSize: 16,
        textAlign: 'center',
        lineHeight: 24,
        fontWeight: '400',
    },
});

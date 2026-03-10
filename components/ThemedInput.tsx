import { Colors } from '@/constants/theme';
import React, { useState } from 'react';
import { StyleProp, StyleSheet, TextInput, TextInputProps, View, ViewStyle } from 'react-native';
import Animated, { interpolateColor, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

interface ThemedInputProps extends Omit<TextInputProps, 'style'> {
    label: string;
    style?: StyleProp<ViewStyle>;
}

export default function ThemedInput({ label, style, ...props }: ThemedInputProps) {
    const [isFocused, setIsFocused] = useState(false);
    const focusAnim = useSharedValue(0);

    const handleFocus = () => {
        setIsFocused(true);
        focusAnim.value = withTiming(1);
    };

    const handleBlur = () => {
        setIsFocused(false);
        focusAnim.value = withTiming(0);
    };

    const animatedContainerStyle = useAnimatedStyle(() => {
        const borderColor = interpolateColor(
            focusAnim.value,
            [0, 1],
            ['#333', Colors.dark.electricCyan]
        );

        return {
            borderColor,
        };
    });

    const animatedLabelStyle = useAnimatedStyle(() => {
        const color = interpolateColor(
            focusAnim.value,
            [0, 1],
            [Colors.dark.icon, Colors.dark.electricCyan]
        );

        return {
            color,
        };
    });

    return (
        <View style={[styles.wrapper, style]}>
            <Animated.Text style={[styles.label, animatedLabelStyle]}>{label}</Animated.Text>
            <Animated.View style={[styles.container, animatedContainerStyle]}>
                <TextInput
                    style={styles.input}
                    placeholderTextColor="#666"
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    {...props}
                />
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        marginBottom: 16,
    },
    label: {
        fontSize: 12,
        marginBottom: 8,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    container: {
        borderWidth: 1,
        borderRadius: 12,
        backgroundColor: '#1A1A1A',
        height: 50,
        justifyContent: 'center',
    },
    input: {
        paddingHorizontal: 16,
        color: '#FFF',
        fontSize: 16,
        height: '100%',
    },
});

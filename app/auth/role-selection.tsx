import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

import { Colors } from '@/constants/theme';

export default function RoleSelection() {
    const router = useRouter();

    const handleRoleSelect = (role: 'trainer' | 'member') => {
        if (role === 'trainer') {
            router.replace('/home');
        } else {
            router.replace('/onboarding/questionnaire');
        }
    };

    return (
        <View style={styles.container}>
            <StatusBar style="light" />

            <Animated.View entering={FadeInDown.delay(200).duration(800)} style={styles.header}>
                <Text style={styles.title}>Choose Your Path</Text>
                <Text style={styles.subtitle}>How will you use Perfit?</Text>
            </Animated.View>

            <View style={styles.cardsContainer}>
                <Animated.View entering={FadeInUp.delay(400).duration(800)} style={styles.cardWrapper}>
                    <TouchableOpacity
                        style={styles.card}
                        activeOpacity={0.8}
                        onPress={() => handleRoleSelect('trainer')}
                    >
                        <View style={[styles.iconContainer, { backgroundColor: 'rgba(192, 38, 211, 0.1)' }]}>
                            <Ionicons name="fitness" size={32} color={Colors.dark.vividPurple} />
                        </View>
                        <View style={styles.cardContent}>
                            <Text style={styles.cardTitle}>Trainer</Text>
                            <Text style={styles.cardDescription}>I want to coach students, manage plans, and track progress.</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={24} color="#666" />
                    </TouchableOpacity>
                </Animated.View>

                <Animated.View entering={FadeInUp.delay(600).duration(800)} style={styles.cardWrapper}>
                    <TouchableOpacity
                        style={styles.card}
                        activeOpacity={0.8}
                        onPress={() => handleRoleSelect('member')}
                    >
                        <View style={[styles.iconContainer, { backgroundColor: 'rgba(0, 240, 255, 0.1)' }]}>
                            <Ionicons name="person" size={32} color={Colors.dark.electricCyan} />
                        </View>
                        <View style={styles.cardContent}>
                            <Text style={styles.cardTitle}>Member</Text>
                            <Text style={styles.cardDescription}>I want to find a coach, follow plans, and achieve my goals.</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={24} color="#666" />
                    </TouchableOpacity>
                </Animated.View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.dark.deepVoid,
        paddingHorizontal: 24,
        paddingTop: 80,
    },
    header: {
        marginBottom: 48,
    },
    title: {
        fontSize: 32,
        fontWeight: '800',
        color: '#FFF',
        marginBottom: 8,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    subtitle: {
        fontSize: 16,
        color: Colors.dark.lightGrey,
    },
    cardsContainer: {
        gap: 24,
    },
    cardWrapper: {
        width: '100%',
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1A1A1A',
        padding: 24,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#333',
    },
    iconContainer: {
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    cardContent: {
        flex: 1,
        marginRight: 8,
    },
    cardTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#FFF',
        marginBottom: 4,
    },
    cardDescription: {
        fontSize: 14,
        color: '#999',
        lineHeight: 20,
    },
});

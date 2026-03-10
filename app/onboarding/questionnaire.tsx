import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Stack, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useMemo, useState } from 'react';
import { Alert, LayoutAnimation, Platform, StyleSheet, Text, TouchableOpacity, UIManager, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import QuestionRenderer from '@/components/onboarding/QuestionRenderer';
import PrimaryButton from '@/components/PrimaryButton';
import { Colors } from '@/constants/theme';
import { ONBOARDING_STEPS, QuestionStep } from './onboarding-data';

if (Platform.OS === 'android') {
    if (UIManager.setLayoutAnimationEnabledExperimental) {
        UIManager.setLayoutAnimationEnabledExperimental(true);
    }
}

export default function Questionnaire() {
    const router = useRouter();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answers, setAnswers] = useState<Record<string, any>>({});
    const [showTrainerComingSoon, setShowTrainerComingSoon] = useState(false);

    const currentStep = ONBOARDING_STEPS[currentIndex];
    const currentAnswer = currentStep ? answers[currentStep.payloadKey] : undefined;

    const progress = useMemo(() => {
        return ((currentIndex + 1) / ONBOARDING_STEPS.length) * 100;
    }, [currentIndex]);

    const handleAnswerChange = (value: any) => {
        setAnswers(prev => ({ ...prev, [currentStep.payloadKey]: value }));
    };

    const validateStep = (step: QuestionStep, value: any): boolean => {
        if (!step.validation) return true;

        if (step.validation.required) {
            if (value === undefined || value === null || value === '') return false;
            if (Array.isArray(value) && value.length === 0) return false;
        }

        if (step.validation.minLength && typeof value === 'string' && value.length < step.validation.minLength) {
            return false;
        }

        return true;
    };

    const handleNext = () => {
        if (!validateStep(currentStep, currentAnswer)) {
            // Shake animation or subtle feedback could go here
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
            Alert.alert('Required', 'Please complete this step to continue.');
            return;
        }

        Haptics.selectionAsync();

        // Branching Logic for Step 1
        if (currentStep.id === 'step_1_path' && currentAnswer === 'trainer') {
            LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
            setShowTrainerComingSoon(true);
            return;
        }

        if (currentIndex < ONBOARDING_STEPS.length - 1) {
            LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
            setCurrentIndex(prev => prev + 1);
        } else {
            // Finish flow
            console.log('Final Payload:', answers);
            router.replace('/home');
        }
    };

    const handleBack = () => {
        Haptics.selectionAsync();
        if (showTrainerComingSoon) {
            LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
            setShowTrainerComingSoon(false);
            return;
        }

        if (currentIndex > 0) {
            LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
            setCurrentIndex(prev => prev - 1);
        } else {
            router.back();
        }
    };

    if (showTrainerComingSoon) {
        return (
            <View style={styles.container}>
                <StatusBar style="light" />
                <SafeAreaView style={styles.safeArea}>
                    <View style={styles.header}>
                        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
                            <Ionicons name="arrow-back" size={24} color="#FFF" />
                        </TouchableOpacity>
                    </View>
                    <View style={styles.centerContent}>
                        <View style={styles.iconCircle}>
                            <Ionicons name="person" size={48} color={Colors.dark.deepVoid} />
                        </View>
                        <Text style={styles.comingSoonTitle}>Personal Training</Text>
                        <Text style={styles.comingSoonSubtitle}>
                            We are currently observing high demand for personal trainers. You've been added to the waitlist.
                        </Text>
                        <PrimaryButton
                            title="Continue Individual Journey"
                            onPress={() => {
                                // Reset to individual path
                                setAnswers(prev => ({ ...prev, path: 'individual' }));
                                setShowTrainerComingSoon(false);
                                setCurrentIndex(1); // Proceed to next step
                            }}
                            style={styles.button}
                        />
                    </View>
                </SafeAreaView>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Stack.Screen options={{ headerShown: false }} />
            <StatusBar style="light" />
            <SafeAreaView style={styles.safeArea}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={handleBack} style={styles.backButton}>
                        <Ionicons name="arrow-back" size={24} color="#FFF" />
                    </TouchableOpacity>
                    <View style={styles.progressBarContainer}>
                        <View style={[styles.progressBarFill, { width: `${progress}%` }]} />
                    </View>
                    <View style={{ width: 40 }} />
                </View>

                {/* Content */}
                <View style={styles.content}>
                    <QuestionRenderer
                        key={currentStep.id}
                        step={currentStep}
                        value={currentAnswer}
                        onChange={handleAnswerChange}
                    />
                </View>

                {/* Footer */}
                <View style={styles.footer}>
                    <PrimaryButton
                        title={currentIndex === ONBOARDING_STEPS.length - 1 ? "Finish" : "Next"}
                        onPress={handleNext}
                        style={styles.button}
                        disabled={!validateStep(currentStep, currentAnswer)} // Optional: visually disable
                    />
                </View>
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.dark.deepVoid,
    },
    safeArea: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        height: 60,
        justifyContent: 'space-between',
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'flex-start',
    },
    progressBarContainer: {
        flex: 1,
        height: 4,
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 2,
        marginHorizontal: 20,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: Colors.dark.neonLime,
        borderRadius: 2,
    },
    content: {
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 20,
    },
    footer: {
        padding: 24,
        marginBottom: 10,
    },
    button: {
        width: '100%',
    },
    // Coming Soon Styles
    centerContent: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 32,
    },
    iconCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: Colors.dark.neonLime,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 32,
    },
    comingSoonTitle: {
        fontSize: 32,
        fontWeight: '800',
        color: '#FFF',
        marginBottom: 16,
        textAlign: 'center',
        textTransform: 'uppercase',
    },
    comingSoonSubtitle: {
        fontSize: 16,
        color: '#AAA',
        textAlign: 'center',
        marginBottom: 48,
        lineHeight: 24,
    },
});

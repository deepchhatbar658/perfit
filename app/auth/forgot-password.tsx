import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useRef, useState } from 'react';
import {
    Alert,
    KeyboardAvoidingView, LayoutAnimation, Platform, ScrollView,
    StyleSheet, Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import Animated, { FadeInRight, FadeOutLeft } from 'react-native-reanimated';

import PrimaryButton from '@/components/PrimaryButton';
import ThemedInput from '@/components/ThemedInput';
import { Colors } from '@/constants/theme';

// Mock API Delay
const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export default function ForgotPassword() {
    const router = useRouter();
    const [step, setStep] = useState(0); // 0: Email, 1: OTP, 2: Reset
    const [isLoading, setIsLoading] = useState(false);

    // Form State
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState(['', '', '', '']);
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    // OTP Timer
    const [timer, setTimer] = useState(30);
    useEffect(() => {
        let interval: ReturnType<typeof setInterval>;
        if (step === 1 && timer > 0) {
            interval = setInterval(() => setTimer(t => t - 1), 1000);
        }
        return () => clearInterval(interval);
    }, [step, timer]);

    const inputs = useRef<TextInput[]>([]);

    const handleBack = () => {
        if (step === 0) router.back();
        else setStep(prev => prev - 1);
    };

    // --- Steps Logic ---

    const submitEmail = async () => {
        // Simple regex for basic validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
            Alert.alert('Invalid Email', 'Please enter a valid email address.');
            return;
        }

        setIsLoading(true);
        await wait(1500); // Simulate API
        setIsLoading(false);
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setStep(1);
        setTimer(30);
    };

    const submitOtp = async () => {
        const code = otp.join('');
        if (code.length < 4) {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
            return;
        }

        // Mock verification (any 4 digit code works)
        setIsLoading(true);
        await wait(1500);
        setIsLoading(false);
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setStep(2);
    };

    const submitReset = async () => {
        if (newPassword.length < 8) {
            Alert.alert('Weak Password', 'Password must be at least 8 characters.');
            return;
        }
        if (newPassword !== confirmPassword) {
            Alert.alert('Mismatch', 'Passwords do not match.');
            return;
        }

        setIsLoading(true);
        await wait(2000);
        setIsLoading(false);
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

        Alert.alert('Success', 'Your password has been reset.', [
            { text: 'Login', onPress: () => router.replace('/auth/login') }
        ]);
    };

    // --- Render Components ---

    const renderStep0_Email = () => (
        <Animated.View entering={FadeInRight} exiting={FadeOutLeft}>
            <Text style={styles.title}>Forgot Password</Text>
            <Text style={styles.subtitle}>Enter your email to receive a reset code.</Text>

            <View style={styles.formContainer}>
                <ThemedInput
                    label="Email Address"
                    placeholder="john@example.com"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={email}
                    onChangeText={setEmail}
                />
            </View>

            <PrimaryButton
                title={isLoading ? "Sending..." : "Continue"}
                onPress={submitEmail}
                disabled={isLoading}
                style={isLoading ? { opacity: 0.7 } : {}}
            />
        </Animated.View>
    );

    const renderStep1_OTP = () => {
        const resetTimer = () => { setTimer(30); };
        const maskedEmail = email.replace(/(.{2})(.*)(?=@)/, (gp1, gp2, gp3) => gp2 + "*".repeat(gp3.length));


        // OTP Input implementation


        const handleOtpChange = (text: string, index: number) => {
            const newOtp = [...otp];
            newOtp[index] = text;
            setOtp(newOtp);

            if (text && index < 3) {
                inputs.current[index + 1]?.focus();
            }
            if (newOtp.join('').length === 4) {
                // Auto submit optional, or just let user click
            }
        };

        const handleOtpKeyPress = (e: any, index: number) => {
            if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
                inputs.current[index - 1]?.focus();
            }
        };

        return (
            <Animated.View entering={FadeInRight} exiting={FadeOutLeft}>
                <Text style={styles.title}>Check your mail</Text>
                <Text style={styles.subtitle}>We sent a code to <Text style={{ color: '#FFF' }}>{maskedEmail}</Text></Text>

                <View style={styles.otpContainer}>
                    {otp.map((digit, index) => (
                        <TextInput
                            key={index}
                            ref={(ref: TextInput | null) => { if (ref) inputs.current[index] = ref; }}
                            style={[
                                styles.otpBox,
                                digit ? styles.otpBoxFilled : null,
                                // Determine focus style externally or simplified here
                            ]}
                            keyboardType="number-pad"
                            maxLength={1}
                            value={digit}
                            onChangeText={(text) => handleOtpChange(text, index)}
                            onKeyPress={(e) => handleOtpKeyPress(e, index)}
                            placeholder="-"
                            placeholderTextColor="#444"
                        />
                    ))}
                </View>

                <View style={styles.timerContainer}>
                    {timer > 0 ? (
                        <Text style={styles.timerText}>Resend code in <Text style={{ color: Colors.dark.electricCyan }}>00:{timer < 10 ? `0${timer}` : timer}</Text></Text>
                    ) : (
                        <TouchableOpacity onPress={resetTimer}>
                            <Text style={styles.resendLink}>Resend Code</Text>
                        </TouchableOpacity>
                    )}
                </View>

                <PrimaryButton
                    title={isLoading ? "Verifying..." : "Verify"}
                    onPress={submitOtp}
                    disabled={isLoading}
                    style={isLoading ? { opacity: 0.7 } : {}}
                />
            </Animated.View>
        );
    };

    const renderStep2_Reset = () => (
        <Animated.View entering={FadeInRight} exiting={FadeOutLeft}>
            <Text style={styles.title}>Reset Password</Text>
            <Text style={styles.subtitle}>Create a strong password for your account.</Text>

            <View style={styles.formContainer}>
                <ThemedInput
                    label="New Password"
                    placeholder="••••••••"
                    secureTextEntry
                    value={newPassword}
                    onChangeText={setNewPassword}
                />
                <ThemedInput
                    label="Confirm Password"
                    placeholder="••••••••"
                    secureTextEntry
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                />
            </View>

            <View style={styles.requirements}>
                <Text style={styles.reqText}>• At least 8 characters</Text>
                <Text style={styles.reqText}>• Must match</Text>
            </View>

            <PrimaryButton
                title={isLoading ? "Updating..." : "Reset Password"}
                onPress={submitReset}
                disabled={isLoading}
                style={isLoading ? { opacity: 0.7 } : {}}
            />
        </Animated.View>
    );

    return (
        <View style={styles.container}>
            <StatusBar style="light" />
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    {/* Header Nav */}
                    <TouchableOpacity onPress={handleBack} style={styles.backBtn}>
                        <Ionicons name="arrow-back" size={24} color="#FFF" />
                    </TouchableOpacity>

                    {/* Progress Indicator (Optional subtle dots) */}
                    <View style={styles.progressRow}>
                        {[0, 1, 2].map(i => (
                            <View key={i} style={[
                                styles.dot,
                                i <= step ? styles.dotActive : null
                            ]} />
                        ))}
                    </View>

                    <View style={styles.stepContainer}>
                        {step === 0 && renderStep0_Email()}
                        {step === 1 && renderStep1_OTP()}
                        {step === 2 && renderStep2_Reset()}
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.dark.deepVoid,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 24,
        paddingTop: 60,
    },
    backBtn: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        marginBottom: 20,
    },
    progressRow: {
        flexDirection: 'row',
        marginBottom: 40,
        gap: 8,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#333',
    },
    dotActive: {
        backgroundColor: Colors.dark.electricCyan,
        width: 24, // Elongated active dot
    },
    stepContainer: {
        flex: 1,
    },
    title: {
        fontSize: 32,
        fontWeight: '800',
        color: '#FFF',
        marginBottom: 8,
        textTransform: 'uppercase',
    },
    subtitle: {
        fontSize: 16,
        color: Colors.dark.lightGrey,
        marginBottom: 32,
        lineHeight: 22,
    },
    formContainer: {
        marginBottom: 24,
    },
    // OTP Styles
    otpContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 32,
    },
    otpBox: {
        width: 64,
        height: 64,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#333',
        backgroundColor: '#1A1A1A',
        color: '#FFF',
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    otpBoxFilled: {
        borderColor: Colors.dark.electricCyan,
        backgroundColor: 'rgba(0, 240, 255, 0.05)',
    },
    timerContainer: {
        alignItems: 'center',
        marginBottom: 32,
    },
    timerText: {
        color: '#666',
        fontSize: 14,
    },
    resendLink: {
        color: Colors.dark.electricCyan,
        fontSize: 14,
        fontWeight: 'bold',
    },
    // Reset Requirement Styles
    requirements: {
        marginBottom: 32,
        gap: 4,
    },
    reqText: {
        color: '#666',
        fontSize: 12,
    },
});

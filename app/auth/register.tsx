import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import PrimaryButton from '@/components/PrimaryButton';
import SocialButton from '@/components/SocialButton';
import ThemedCheckbox from '@/components/ThemedCheckbox';
import ThemedInput from '@/components/ThemedInput';
import { Colors } from '@/constants/theme';

export default function Register() {
    const router = useRouter();
    const [agreed, setAgreed] = useState(false);

    return (
        <View style={styles.container}>
            <StatusBar style="light" />
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    <Animated.View entering={FadeInDown.delay(200).duration(800)} style={styles.header}>
                        <Text style={styles.title}>Join the Elite</Text>
                        <Text style={styles.subtitle}>Start your journey to perfection.</Text>
                    </Animated.View>

                    <Animated.View entering={FadeInDown.delay(400).duration(800)} style={styles.form}>
                        <View style={styles.row}>
                            <ThemedInput label="First Name" placeholder="John" style={{ flex: 1, marginRight: 8 }} />
                            <ThemedInput label="Last Name" placeholder="Doe" style={{ flex: 1, marginLeft: 8 }} />
                        </View>

                        <ThemedInput label="Email" placeholder="john@example.com" keyboardType="email-address" autoCapitalize="none" />
                        <ThemedInput label="Password" placeholder="••••••••" secureTextEntry />

                        <View style={styles.checkboxContainer}>
                            <ThemedCheckbox
                                checked={agreed}
                                onPress={() => setAgreed(!agreed)}
                                label="I agree to the Terms & Conditions"
                            />
                        </View>

                        <PrimaryButton title="Create Account" onPress={() => router.replace('/auth/role-selection')} style={styles.button} />

                        <View style={styles.divider}>
                            <View style={styles.line} />
                            <Text style={styles.dividerText}>Or continue with</Text>
                            <View style={styles.line} />
                        </View>

                        <SocialButton title="Sign up with Google" icon="logo-google" />
                    </Animated.View>

                    <Animated.View entering={FadeInDown.delay(600).duration(800)} style={styles.footer}>
                        <Text style={styles.footerText}>Already have an account? </Text>
                        <Text style={styles.link} onPress={() => router.replace('/auth/login')}>Login</Text>
                    </Animated.View>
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
        paddingTop: 80,
        paddingBottom: 40,
    },
    header: {
        marginBottom: 40,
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
    form: {
        marginBottom: 24,
    },
    row: {
        flexDirection: 'row',
    },
    checkboxContainer: {
        marginBottom: 24,
    },
    button: {
        marginBottom: 32,
    },
    divider: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 32,
    },
    line: {
        flex: 1,
        height: 1,
        backgroundColor: '#333',
    },
    dividerText: {
        color: '#666',
        marginHorizontal: 16,
        fontSize: 14,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 'auto',
    },
    footerText: {
        color: Colors.dark.lightGrey,
        fontSize: 14,
    },
    link: {
        color: Colors.dark.electricCyan,
        fontSize: 14,
        fontWeight: 'bold',
    },
});

import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, TouchableOpacityProps } from 'react-native';

interface SocialButtonProps extends TouchableOpacityProps {
    title: string;
    icon: keyof typeof Ionicons.glyphMap;
}

export default function SocialButton({ title, icon, style, ...props }: SocialButtonProps) {
    return (
        <TouchableOpacity style={[styles.container, style]} activeOpacity={0.8} {...props}>
            <Ionicons name={icon} size={20} color="#FFF" style={styles.icon} />
            <Text style={styles.text}>{title}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        height: 50,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#333',
        backgroundColor: '#1A1A1A',
    },
    icon: {
        marginRight: 10,
    },
    text: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '600',
    },
});

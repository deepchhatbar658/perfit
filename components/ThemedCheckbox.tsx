import { Colors } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface ThemedCheckboxProps {
    checked: boolean;
    onPress: () => void;
    label?: string;
}

export default function ThemedCheckbox({ checked, onPress, label }: ThemedCheckboxProps) {
    return (
        <TouchableOpacity onPress={onPress} style={styles.container} activeOpacity={0.8}>
            <View style={[styles.checkbox, checked && styles.checked]}>
                {checked && <Ionicons name="checkmark" size={14} color="#000" />}
            </View>
            {label && <Text style={styles.label}>{label}</Text>}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    checkbox: {
        width: 20,
        height: 20,
        borderRadius: 6,
        borderWidth: 1,
        borderColor: Colors.dark.electricCyan,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
    },
    checked: {
        backgroundColor: Colors.dark.electricCyan,
    },
    label: {
        color: Colors.dark.lightGrey,
        fontSize: 14,
    },
});

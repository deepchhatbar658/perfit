import { QuestionOption, QuestionStep } from '@/app/onboarding/onboarding-data';
import { Colors } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

interface QuestionRendererProps {
    step: QuestionStep;
    value: any;
    onChange: (value: any) => void;
}

export default function QuestionRenderer({ step, value, onChange }: QuestionRendererProps) {

    const renderContent = () => {
        switch (step.type) {
            case 'decision':
                return <DecisionView options={step.options || []} value={value} onChange={onChange} />;
            case 'single-select':
                return <SingleSelect options={step.options || []} value={value} onChange={onChange} layout={step.layout} />;
            case 'multi-select':
                return <MultiSelect options={step.options || []} value={value} onChange={onChange} layout={step.layout} />;
            case 'input':
                return <InputView placeholder={step.placeholder} value={value} onChange={onChange} />;
            case 'date':
                return <DateInput value={value} onChange={onChange} />;
            case 'body-stats':
                return <BodyStatsInput value={value} onChange={onChange} />;
            default:
                return null;
        }
    };

    return (
        <Animated.View
            entering={FadeInDown.duration(400)}
            key={step.id}
            style={styles.container}
        >
            <Text style={styles.label}>{step.label}</Text>
            {step.description && <Text style={styles.description}>{step.description}</Text>}
            <View style={styles.contentContainer}>
                {renderContent()}
            </View>
        </Animated.View>
    );
}

// --- Sub-components ---

const DecisionView = ({ options, value, onChange }: { options: QuestionOption[], value: string, onChange: (val: string) => void }) => {
    return (
        <View style={styles.decisionContainer}>
            {options.map((option, index) => {
                const isSelected = value === option.value;
                const isPrimary = index === 0; // First option is primary "Hire a Trainer"

                return (
                    <TouchableOpacity
                        key={option.value}
                        onPress={() => onChange(option.value)}
                        style={[
                            styles.decisionCard,
                            isPrimary ? styles.decisionCardPrimary : styles.decisionCardSecondary,
                            isSelected && styles.decisionCardSelected
                        ]}
                        activeOpacity={0.8}
                    >
                        <View style={styles.iconContainer}>
                            <Ionicons
                                name={option.icon as any || (isPrimary ? "person" : "walk")}
                                size={24}
                                color={isPrimary ? '#000' : '#FFF'}
                            />
                        </View>
                        <View style={styles.textContainer}>
                            <Text style={[
                                styles.optionTitle,
                                isPrimary ? styles.textDark : styles.textLight
                            ]}>
                                {option.label}
                            </Text>
                            {option.description && (
                                <Text style={[
                                    styles.optionDescription,
                                    isPrimary ? styles.textDarkDim : styles.textLightDim
                                ]}>
                                    {option.description}
                                </Text>
                            )}
                        </View>
                        {isSelected && (
                            <View style={styles.checkIcon}>
                                <Ionicons name="checkmark-circle" size={24} color={isPrimary ? '#000' : Colors.dark.tint} />
                            </View>
                        )}
                    </TouchableOpacity>
                );
            })}
        </View>
    );
};

const SingleSelect = ({ options, value, onChange, layout }: { options: QuestionOption[], value: string, onChange: (val: string) => void, layout?: 'list' | 'grid' }) => {
    const isGrid = layout === 'grid';

    if (isGrid) {
        return (
            <View style={styles.gridContainer}>
                {options.map((option) => {
                    const isSelected = value === option.value;
                    return (
                        <TouchableOpacity
                            key={option.value}
                            style={[
                                styles.gridItem,
                                isSelected && styles.gridItemSelected
                            ]}
                            onPress={() => onChange(option.value)}
                        >
                            <Ionicons
                                name={option.icon as any || 'ellipse-outline'}
                                size={32}
                                color={isSelected ? Colors.dark.neonLime : '#666'}
                            />
                            <Text style={[styles.gridItemText, isSelected && styles.gridItemTextSelected]}>
                                {option.label}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>
        );
    }

    return (
        <View style={styles.listContainer}>
            {options.map((option) => (
                <TouchableOpacity
                    key={option.value}
                    style={[styles.optionItem, value === option.value && styles.optionItemSelected]}
                    onPress={() => onChange(option.value)}
                >
                    <View style={styles.optionContent}>
                        {option.icon && (
                            <Ionicons name={option.icon as any} size={24} color={value === option.value ? '#FFF' : '#AAA'} style={{ marginRight: 12 }} />
                        )}
                        <View>
                            <Text style={[styles.optionText, value === option.value && styles.optionTextSelected]}>
                                {option.label}
                            </Text>
                            {option.description && (
                                <Text style={styles.optionSubtext}>{option.description}</Text>
                            )}
                        </View>
                    </View>
                    {value === option.value && <Ionicons name="checkmark" size={20} color="#FFF" />}
                </TouchableOpacity>
            ))}
        </View>
    );
};

const MultiSelect = ({ options, value, onChange, layout }: { options: QuestionOption[], value: string[], onChange: (val: string[]) => void, layout?: 'list' | 'grid' }) => {
    const selectedValues = Array.isArray(value) ? value : [];

    const toggleOption = (optValue: string) => {
        if (selectedValues.includes(optValue)) {
            onChange(selectedValues.filter(v => v !== optValue));
        } else {
            onChange([...selectedValues, optValue]);
        }
    };

    const isGrid = layout === 'grid';

    if (isGrid) {
        return (
            <View style={styles.gridContainer}>
                {options.map((option) => {
                    const isSelected = selectedValues.includes(option.value);
                    return (
                        <TouchableOpacity
                            key={option.value}
                            style={[
                                styles.gridItem,
                                isSelected && styles.gridItemSelected
                            ]}
                            onPress={() => toggleOption(option.value)}
                        >
                            <Ionicons
                                name={option.icon as any || 'ellipse-outline'}
                                size={32}
                                color={isSelected ? Colors.dark.neonLime : '#666'}
                            />
                            <Text style={[styles.gridItemText, isSelected && styles.gridItemTextSelected]}>
                                {option.label}
                            </Text>
                            {isSelected && <View style={styles.gridCheck}><Ionicons name="checkmark-circle" size={16} color={Colors.dark.neonLime} /></View>}
                        </TouchableOpacity>
                    );
                })}
            </View>
        );
    }

    return (
        <View style={styles.listContainer}>
            {options.map((option) => {
                const isSelected = selectedValues.includes(option.value);
                return (
                    <TouchableOpacity
                        key={option.value}
                        style={[styles.optionItem, isSelected && styles.optionItemSelected]}
                        onPress={() => toggleOption(option.value)}
                    >
                        <View style={styles.optionContent}>
                            {option.icon && (
                                <Ionicons name={option.icon as any} size={24} color={isSelected ? '#FFF' : '#AAA'} style={{ marginRight: 12 }} />
                            )}
                            <Text style={[styles.optionText, isSelected && styles.optionTextSelected]}>
                                {option.label}
                            </Text>
                        </View>
                        <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
                            {isSelected && <Ionicons name="checkmark" size={14} color="#FFF" />}
                        </View>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
};

const InputView = ({ placeholder, value, onChange }: { placeholder?: string, value: string, onChange: (val: string) => void }) => {
    return (
        <View style={styles.inputContainer}>
            <TextInput
                style={styles.textInput}
                placeholder={placeholder}
                placeholderTextColor="#666"
                value={value || ''}
                onChangeText={onChange}
                autoCapitalize="words"
            />
        </View>
    );
};

const DateInput = ({ value, onChange }: { value: any, onChange: (val: any) => void }) => {
    const [day, setDay] = useState(value?.day || '');
    const [month, setMonth] = useState(value?.month || '');
    const [year, setYear] = useState(value?.year || '');

    useEffect(() => {
        if (day && month && year) {
            onChange({ day, month, year });
        }
    }, [day, month, year]);

    return (
        <View style={styles.dateContainer}>
            <View style={styles.dateInputWrapper}>
                <TextInput
                    style={styles.dateInput}
                    placeholder="DD"
                    placeholderTextColor="#666"
                    keyboardType="number-pad"
                    maxLength={2}
                    value={day}
                    onChangeText={setDay}
                />
                <Text style={styles.dateSeparator}>/</Text>
                <TextInput
                    style={styles.dateInput}
                    placeholder="MM"
                    placeholderTextColor="#666"
                    keyboardType="number-pad"
                    maxLength={2}
                    value={month}
                    onChangeText={setMonth}
                />
                <Text style={styles.dateSeparator}>/</Text>
                <TextInput
                    style={[styles.dateInput, { flex: 2 }]} // Wider year
                    placeholder="YYYY"
                    placeholderTextColor="#666"
                    keyboardType="number-pad"
                    maxLength={4}
                    value={year}
                    onChangeText={setYear}
                />
            </View>
        </View>
    );
};

const BodyStatsInput = ({ value, onChange }: { value: any, onChange: (val: any) => void }) => {
    const [height, setHeight] = useState(value?.height || '');
    const [heightUnit, setHeightUnit] = useState<'cm' | 'ft'>(value?.heightUnit || 'cm');
    const [weight, setWeight] = useState(value?.weight || '');
    const [weightUnit, setWeightUnit] = useState<'kg' | 'lbs'>(value?.weightUnit || 'kg');

    useEffect(() => {
        onChange({ height, heightUnit, weight, weightUnit });
    }, [height, heightUnit, weight, weightUnit]);

    return (
        <View style={styles.statsContainer}>
            {/* Height Row */}
            <View style={styles.statRow}>
                <Text style={styles.statLabel}>Height</Text>
                <View style={styles.statInputGroup}>
                    <TextInput
                        style={styles.statInput}
                        placeholder="0"
                        placeholderTextColor="#666"
                        keyboardType="numeric"
                        value={height}
                        onChangeText={setHeight}
                    />
                    <View style={styles.toggleContainer}>
                        <TouchableOpacity
                            style={[styles.toggleBtn, heightUnit === 'cm' && styles.toggleBtnActive]}
                            onPress={() => setHeightUnit('cm')}
                        >
                            <Text style={[styles.toggleText, heightUnit === 'cm' && styles.toggleTextActive]}>CM</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.toggleBtn, heightUnit === 'ft' && styles.toggleBtnActive]}
                            onPress={() => setHeightUnit('ft')}
                        >
                            <Text style={[styles.toggleText, heightUnit === 'ft' && styles.toggleTextActive]}>FT</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

            {/* Weight Row */}
            <View style={styles.statRow}>
                <Text style={styles.statLabel}>Weight</Text>
                <View style={styles.statInputGroup}>
                    <TextInput
                        style={styles.statInput}
                        placeholder="0"
                        placeholderTextColor="#666"
                        keyboardType="numeric"
                        value={weight}
                        onChangeText={setWeight}
                    />
                    <View style={styles.toggleContainer}>
                        <TouchableOpacity
                            style={[styles.toggleBtn, weightUnit === 'kg' && styles.toggleBtnActive]}
                            onPress={() => setWeightUnit('kg')}
                        >
                            <Text style={[styles.toggleText, weightUnit === 'kg' && styles.toggleTextActive]}>KG</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.toggleBtn, weightUnit === 'lbs' && styles.toggleBtnActive]}
                            onPress={() => setWeightUnit('lbs')}
                        >
                            <Text style={[styles.toggleText, weightUnit === 'lbs' && styles.toggleTextActive]}>LB</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        paddingHorizontal: 4,
    },
    label: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#FFF',
        marginBottom: 8,
    },
    description: {
        fontSize: 16,
        color: '#AAA',
        marginBottom: 32,
        lineHeight: 24,
    },
    contentContainer: {
        width: '100%',
    },
    // Decision View
    decisionContainer: {
        gap: 16,
    },
    decisionCard: {
        padding: 24,
        borderRadius: 16,
        borderWidth: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    decisionCardPrimary: {
        backgroundColor: Colors.dark.neonLime, // Brand color for primary path
        borderColor: Colors.dark.neonLime,
    },
    decisionCardSecondary: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
    },
    decisionCardSelected: {
        borderColor: '#FFF',
        borderWidth: 2,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    textContainer: {
        flex: 1,
    },
    optionTitle: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 4,
    },
    optionDescription: {
        fontSize: 14,
    },
    textDark: { color: '#000' },
    textLight: { color: '#FFF' },
    textDarkDim: { color: 'rgba(0,0,0,0.7)' },
    textLightDim: { color: 'rgba(255,255,255,0.6)' },
    checkIcon: {
        marginLeft: 8,
    },
    // List/Select Styles
    listContainer: {
        gap: 12,
    },
    optionItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 20,
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    optionItemSelected: {
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderColor: Colors.dark.tint,
    },
    optionText: {
        fontSize: 16,
        color: '#CCC',
        fontWeight: '500',
    },
    optionTextSelected: {
        color: '#FFF',
        fontWeight: '700',
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 6,
        borderWidth: 2,
        borderColor: '#666',
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkboxSelected: {
        backgroundColor: Colors.dark.tint,
        borderColor: Colors.dark.tint,
    },
    // Input Styles
    inputContainer: {
        width: '100%',
    },
    textInput: {
        width: '100%',
        backgroundColor: 'rgba(255,255,255,0.05)',
        padding: 20,
        borderRadius: 12,
        color: '#FFF',
        fontSize: 18,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    // Date Input Styles
    dateContainer: {
        width: '100%',
    },
    dateInputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    dateInput: {
        flex: 1,
        backgroundColor: 'rgba(255,255,255,0.05)',
        padding: 20,
        borderRadius: 12,
        color: '#FFF',
        fontSize: 18,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
        textAlign: 'center',
    },
    dateSeparator: {
        fontSize: 24,
        color: '#666',
    },
    // Body Stats Styles
    statsContainer: {
        gap: 24,
    },
    statRow: {
        width: '100%',
    },
    statLabel: {
        fontSize: 16,
        color: '#CCC',
        marginBottom: 8,
    },
    statInputGroup: {
        flexDirection: 'row',
        gap: 12,
    },
    statInput: {
        flex: 1,
        backgroundColor: 'rgba(255,255,255,0.05)',
        padding: 20,
        borderRadius: 12,
        color: '#FFF',
        fontSize: 18,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    toggleContainer: {
        flexDirection: 'row',
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
        overflow: 'hidden',
    },
    toggleBtn: {
        paddingVertical: 18,
        paddingHorizontal: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    toggleBtnActive: {
        backgroundColor: Colors.dark.neonLime,
    },
    toggleText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#666',
    },
    toggleTextActive: {
        color: '#000',
    },
    // Grid Styles
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    gridItem: {
        width: '48%', // Approx 2 columns
        aspectRatio: 1,
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
    },
    gridItemSelected: {
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderColor: Colors.dark.neonLime,
        borderWidth: 1,
    },
    gridItemText: {
        marginTop: 12,
        fontSize: 14,
        fontWeight: '600',
        color: '#CCC',
        textAlign: 'center',
    },
    gridItemTextSelected: {
        color: '#FFF',
    },
    gridCheck: {
        position: 'absolute',
        top: 8,
        right: 8,
    },
    // Enhanced Option Styles
    optionContent: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    optionSubtext: {
        fontSize: 12,
        color: '#888',
        marginTop: 2,
    },
});

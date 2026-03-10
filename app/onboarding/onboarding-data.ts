export type StepType = 'decision' | 'single-select' | 'multi-select' | 'input' | 'slider' | 'intro' | 'date' | 'body-stats';

export interface QuestionOption {
    label: string;
    value: string;
    description?: string;
    icon?: string; // Ionicons name
}

export interface ValidationRule {
    required?: boolean;
    minLength?: number;
    maxLength?: number;
    min?: number;
    max?: number;
    pattern?: string;
}

export interface QuestionStep {
    id: string;
    type: StepType;
    label: string;
    description?: string;
    options?: QuestionOption[];
    payloadKey: string;
    validation?: ValidationRule;
    placeholder?: string;
    layout?: 'list' | 'grid'; // formatting hint
}

export const ONBOARDING_STEPS: QuestionStep[] = [
    {
        id: 'step_1_path',
        type: 'decision',
        label: 'Choose Your Path',
        description: 'How would you like to start your journey with Perfit?',
        payloadKey: 'path',
        validation: { required: true },
        options: [
            {
                label: 'Hire a Trainer',
                value: 'trainer',
                description: 'Get personalized coaching and guidance from expert trainers.',
                icon: 'person'
            },
            {
                label: 'Continue Individual Journey',
                value: 'individual',
                description: 'Track your own workouts and progress at your own pace.',
                icon: 'walk'
            }
        ]
    },
    {
        id: 'step_2_gender',
        type: 'single-select',
        label: 'What is your gender?',
        payloadKey: 'gender',
        validation: { required: true },
        options: [
            { label: 'Male', value: 'male' },
            { label: 'Female', value: 'female' },
            { label: 'Other', value: 'other' }
        ]
    },
    {
        id: 'step_3_dob',
        type: 'date',
        label: 'When were you born?',
        description: 'This helps us personalize your plan.',
        payloadKey: 'dob',
        validation: { required: true }
    },
    {
        id: 'step_4_body_stats',
        type: 'body-stats',
        label: 'Body Measurements',
        description: 'We use this to calculate your BMI and calories.',
        payloadKey: 'bodyStats',
        validation: { required: true }
    },
    // --- NEW STEPS START ---
    {
        id: 'step_experience',
        type: 'single-select',
        label: 'Experience Level',
        description: 'This controls the complexity of your workouts.',
        payloadKey: 'experience',
        validation: { required: true },
        options: [
            { label: 'Beginner', value: 'beginner', description: 'New to fitness or getting back into it.' },
            { label: 'Intermediate', value: 'intermediate', description: 'Train regularly and know the basics.' },
            { label: 'Advanced', value: 'advanced', description: 'Performance focused training.' }
        ]
    },
    {
        id: 'step_environment',
        type: 'single-select',
        label: 'Training Environment',
        description: 'Where do you usually work out?',
        payloadKey: 'environment',
        validation: { required: true },
        layout: 'grid',
        options: [
            { label: 'Home', value: 'home', icon: 'home' },
            { label: 'Gym', value: 'gym', icon: 'barbell' },
            { label: 'Outdoor', value: 'outdoor', icon: 'leaf' },
            { label: 'Mixed', value: 'mixed', icon: 'shuffle' }
        ]
    },
    {
        id: 'step_equipment',
        type: 'multi-select',
        label: 'Available Equipment',
        description: 'Select all that you have access to.',
        payloadKey: 'equipment',
        validation: { required: true },
        options: [
            { label: 'Dumbbells', value: 'dumbbells', icon: 'barbell-outline' },
            { label: 'Resistance Bands', value: 'bands', icon: 'infinite' }, // infinite looks like bands
            { label: 'Barbell', value: 'barbell', icon: 'barbell' },
            { label: 'Kettlebells', value: 'kettlebells', icon: 'water' }, // close enough
            { label: 'Bench', value: 'bench', icon: 'easel' },
            { label: 'Pull-up Bar', value: 'pullup_bar', icon: 'construct' },
            { label: 'Bodyweight Only', value: 'bodyweight', icon: 'body' }
        ]
    },
    {
        id: 'step_activity',
        type: 'single-select',
        label: 'Current Activity Level',
        description: 'How active are you in daily life?',
        payloadKey: 'activityLevel',
        validation: { required: true },
        options: [
            { label: 'Sedentary', value: 'sedentary', description: 'Little to no exercise' },
            { label: 'Lightly Active', value: 'light', description: 'Light exercise 1-3 days/week' },
            { label: 'Moderately Active', value: 'moderate', description: 'Moderate exercise 3-5 days/week' },
            { label: 'Very Active', value: 'very', description: 'Heavy exercise 6-7 days/week' },
            { label: 'Athlete', value: 'athlete', description: 'Physical job or 2x training' }
        ]
    },
    {
        id: 'step_health',
        type: 'multi-select',
        label: 'Health Considerations',
        description: 'Do you have any existing issues? Select all that apply.',
        payloadKey: 'health',
        validation: { required: false }, // Optional
        options: [
            { label: 'Back Pain', value: 'back_pain' },
            { label: 'Knee Issues', value: 'knee_issues' },
            { label: 'Shoulder Issues', value: 'shoulder_issues' },
            { label: 'No Issues', value: 'none' }
        ]
    },
    {
        id: 'step_schedule_days',
        type: 'single-select',
        label: 'Weekly Schedule',
        description: 'How many days per week can you train?',
        payloadKey: 'scheduleDays',
        validation: { required: true },
        options: [
            { label: '3 Days', value: '3' },
            { label: '4 Days', value: '4' },
            { label: '5 Days', value: '5' },
            { label: '6 Days', value: '6' }
        ]
    },
    {
        id: 'step_schedule_time',
        type: 'single-select',
        label: 'Preferred Time',
        description: 'When does training fit best in your day?',
        payloadKey: 'scheduleTime',
        validation: { required: true },
        options: [
            { label: 'Morning', value: 'morning', icon: 'sunny' },
            { label: 'Afternoon', value: 'afternoon', icon: 'time' },
            { label: 'Night', value: 'night', icon: 'moon' }
        ]
    },
    {
        id: 'step_motivation',
        type: 'single-select',
        label: 'Motivation Style',
        description: 'What keeps you going?',
        payloadKey: 'motivation',
        validation: { required: true },
        options: [
            { label: 'Challenge-based', value: 'challenge', icon: 'trophy', description: 'I want to unlock achievements.' },
            { label: 'Calm/Steady', value: 'steady', icon: 'leaf', description: 'I want a consistent routine.' },
            { label: 'Strict Discipline', value: 'discipline', icon: 'military', description: 'Tell me exactly what to do.' }, // military mock
            { label: 'Social', value: 'social', icon: 'people', description: 'I like training with others.' },
            { label: 'Gamified', value: 'gamified', icon: 'game-controller', description: 'I want streaks and points.' }
        ]
    },
    // --- END NEW STEPS ---
    {
        id: 'step_goal',
        type: 'multi-select',
        label: 'What are your goals?',
        description: 'Select all that apply',
        payloadKey: 'goals',
        validation: { required: true },
        options: [
            { label: 'Lose Weight', value: 'lose_weight' },
            { label: 'Build Muscle', value: 'build_muscle' },
            { label: 'Improve Stamina', value: 'improve_stamina' },
            { label: 'Flexibility', value: 'flexibility' }
        ]
    },
    {
        id: 'step_name',
        type: 'input',
        label: 'What should we call you?',
        payloadKey: 'displayName',
        placeholder: 'Enter your name',
        validation: { required: true, minLength: 2 }
    }
];

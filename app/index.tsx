import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useRef, useState } from "react";
import { Animated, FlatList, StyleSheet, View, ViewToken } from "react-native";
import { useSharedValue } from "react-native-reanimated";

import NextButton from "@/components/NextButton";
import OnboardingItem, { OnboardingData } from "@/components/OnboardingItem";
import Paginator from "@/components/Paginator";
import { Colors } from "@/constants/theme";
import crashlytics from "@react-native-firebase/crashlytics";
const slides: OnboardingData[] = [
  {
    id: "1",
    title: "Track. Analyze. Evolve.",
    description:
      "Real-time metrics that turn sweat into data. Watch your progress unfold with precision.",
    icon: "stats-chart",
    color: Colors.dark.electricCyan,
  },
  {
    id: "2",
    title: "Elite Coaching. On Demand.",
    description:
      "Direct access to world-class trainers. Personalized plans, real-time feedback, zero guesswork.",
    icon: "people",
    color: Colors.dark.vividPurple,
  },
  {
    id: "3",
    title: "Level Up Your Life.",
    description:
      "Earn badges, crush challenges, and climb the leaderboard. Fitness is now your favorite game.",
    icon: "trophy",
    color: Colors.dark.neonLime,
  },
  {
    id: "4",
    title: "Clarity in Chaos.",
    description:
      "Daily insights distilled into clear, actionable data. Know exactly what to do next.",
    icon: "pulse",
    color: Colors.dark.electricCyan,
  },
];

export default function Onboarding() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollX = useSharedValue(0);
  const slidesRef = useRef<FlatList>(null);
  const router = useRouter();

  const viewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0 && viewableItems[0].index !== null) {
        setCurrentIndex(viewableItems[0].index);
      }
    },
  ).current;

  const viewConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

  const scrollTo = () => {
    if (currentIndex < slides.length - 1) {
      slidesRef.current?.scrollToIndex({ index: currentIndex + 1 });
    } else {
      router.replace("/auth/register");
    }
  };

  useEffect(() => {
    crashlytics().log("App mounted.");
  }, []);
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <View style={{ flex: 3 }}>
        <Animated.FlatList
          data={slides}
          renderItem={({ item }) => <OnboardingItem item={item} />}
          horizontal
          showsHorizontalScrollIndicator={false}
          pagingEnabled
          bounces={false}
          keyExtractor={(item) => item.id}
          onScroll={(event) => {
            scrollX.value = event.nativeEvent.contentOffset.x;
          }}
          scrollEventThrottle={32}
          onViewableItemsChanged={viewableItemsChanged}
          viewabilityConfig={viewConfig}
          ref={slidesRef}
        />
      </View>

      <Paginator data={slides} scrollX={scrollX} />

      <NextButton
        scrollTo={scrollTo}
        percentage={(currentIndex + 1) * (100 / slides.length)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.dark.deepVoid,
  },
});

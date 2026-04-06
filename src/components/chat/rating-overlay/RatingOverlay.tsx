import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import Animated, {FadeIn, FadeOut, LinearTransition} from 'react-native-reanimated';
import {BlurView} from '@react-native-community/blur';

import {ratingOverlayStyles as styles} from './ratingOverlay.styles';
import {useRatingOverlay} from './useRatingOverlay';

type RatingOverlayProps = {
  visible: boolean;
  rating: number;
  onRate: (value: number) => void;
  onSubmit: () => void;
};

export function RatingOverlay({visible, rating, onRate, onSubmit}: RatingOverlayProps) {
  const {stars, isSelected} = useRatingOverlay(rating);
  const canSubmit = rating > 0;

  if (!visible) {
    return null;
  }

  return (
    <Animated.View
      entering={FadeIn.duration(220)}
      exiting={FadeOut.duration(180)}
      style={styles.overlayRoot}
      accessibilityViewIsModal
      importantForAccessibility="yes">
      <BlurView
        blurType="dark"
        blurAmount={14}
        reducedTransparencyFallbackColor="#120A1D"
        style={StyleSheet.absoluteFill}
      />
      <Animated.View layout={LinearTransition.springify()} style={styles.ratingCard}>
        <Text style={styles.ratingTitle}>Rate your session</Text>
        <Text style={styles.ratingSubtitle}>Thank you for consulting with MyNaksh.</Text>
        <View style={styles.starsRow} accessibilityLabel={`${rating} out of 5 stars selected`}>
          {stars.map(star => (
            <Pressable
              key={star}
              onPress={() => onRate(star)}
              style={styles.starTap}
              accessibilityRole="button"
              accessibilityLabel={`${star} star${star === 1 ? '' : 's'}`}
              accessibilityState={{selected: isSelected(star)}}>
              <Animated.Text style={[styles.starText, isSelected(star) ? styles.starSelected : undefined]}>
                ★
              </Animated.Text>
            </Pressable>
          ))}
        </View>
        <Pressable
          onPress={onSubmit}
          disabled={!canSubmit}
          style={[styles.submitRatingBtn, !canSubmit && styles.submitRatingBtnDisabled]}
          accessibilityRole="button"
          accessibilityState={{disabled: !canSubmit}}
          accessibilityLabel="Submit rating">
          <Text style={styles.submitRatingText}>Submit Rating</Text>
        </Pressable>
      </Animated.View>
    </Animated.View>
  );
}

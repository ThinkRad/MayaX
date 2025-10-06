import { Stack } from 'expo-router';
import { StyleSheet, View, ScrollView, Text } from 'react-native';
import { useState } from 'react';
import { PanGestureHandler, State, GestureHandlerRootView } from 'react-native-gesture-handler';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TzolkinDayDisplay } from '~/components/TzolkinDayDisplay';
import { DaySelector } from '~/components/DaySelector';
import { getTzolkinDay } from '~/lib/tzolkin';

export default function Home() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const currentTzolkinDay = getTzolkinDay(currentDate);
  const insets = useSafeAreaInsets();
  
  // Check if it's Day Out of Time
  const isDayOutOfTime = currentTzolkinDay === null;

  const navigateDay = (direction: 'forward' | 'backward') => {
    const newDate = new Date(currentDate);
    if (direction === 'forward') {
      newDate.setDate(newDate.getDate() + 1);
    } else {
      newDate.setDate(newDate.getDate() - 1);
    }
    setCurrentDate(newDate);
  };

  const onGestureEvent = (event: any) => {
    if (event.nativeEvent.state === State.END) {
      const { translationX } = event.nativeEvent;
      const threshold = 50; // Minimum swipe distance
      
      if (translationX > threshold) {
        // Swipe right - go to previous day
        navigateDay('backward');
      } else if (translationX < -threshold) {
        // Swipe left - go to next day
        navigateDay('forward');
      }
    }
  };

  return (
    <>
      <Stack.Screen options={{ 
        title: isDayOutOfTime ? "Day Out of Time" : `${currentTzolkinDay?.dayNumber} - ${currentTzolkinDay?.signature}` || "Tzolkin Day"
      }} />
      <GestureHandlerRootView style={styles.container}>
        <PanGestureHandler onHandlerStateChange={onGestureEvent}>
          <View style={styles.gestureContainer}>
            <ScrollView 
              style={styles.scrollView}
              contentInset={{ bottom: 90 }}
              contentInsetAdjustmentBehavior="automatic"
            >
              {isDayOutOfTime ? (
                <View style={styles.dayOutOfTimeContainer}>
                  <Text style={styles.dayOutOfTimeTitle}>Day Out of Time</Text>
                  <Text style={styles.dayOutOfTimeSubtitle}>July 25</Text>
                  <Text style={styles.dayOutOfTimeDescription}>
                    A day of peace, art, and forgiveness. No kin, no glyph, no tone.
                  </Text>
                </View>
              ) : (
                <TzolkinDayDisplay tzolkinDay={currentTzolkinDay} />
              )}
            </ScrollView>
          </View>
        </PanGestureHandler>
        <DaySelector 
          tzolkinDay={currentTzolkinDay} 
          date={currentDate} 
          onDateChange={setCurrentDate} 
        />
      </GestureHandlerRootView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  gestureContainer: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  dayOutOfTimeContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  dayOutOfTimeTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: 16,
  },
  dayOutOfTimeSubtitle: {
    fontSize: 24,
    color: '#7f8c8d',
    textAlign: 'center',
    marginBottom: 24,
  },
  dayOutOfTimeDescription: {
    fontSize: 18,
    color: '#34495e',
    textAlign: 'center',
    lineHeight: 28,
  },
});

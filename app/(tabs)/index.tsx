import { Stack } from 'expo-router';
import { StyleSheet, View, ScrollView } from 'react-native';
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
      <Stack.Screen options={{ title: currentTzolkinDay.signature }} />
      <GestureHandlerRootView style={styles.container}>
        <PanGestureHandler onHandlerStateChange={onGestureEvent}>
          <View style={styles.gestureContainer}>
            <ScrollView 
              style={styles.scrollView}
              contentInset={{ bottom: 90 }}
              contentInsetAdjustmentBehavior="automatic"
            >
              <TzolkinDayDisplay tzolkinDay={currentTzolkinDay} />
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
});

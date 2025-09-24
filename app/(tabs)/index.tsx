import { Stack } from 'expo-router';
import { StyleSheet, View, ScrollView } from 'react-native';
import { TzolkinDayDisplay } from '~/components/TzolkinDayDisplay';
import { getTodayTzolkinDay } from '~/lib/tzolkin';

export default function Home() {
  const todayTzolkinDay = getTodayTzolkinDay();

  return (
    <>
      <Stack.Screen options={{ title: todayTzolkinDay.signature }} />
      <ScrollView style={styles.container}>
        <TzolkinDayDisplay tzolkinDay={todayTzolkinDay} />
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
});

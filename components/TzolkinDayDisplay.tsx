import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { TzolkinDay } from '~/lib/tzolkin';

interface TzolkinDayDisplayProps {
  tzolkinDay: TzolkinDay;
  date?: Date;
}

export function TzolkinDayDisplay({ tzolkinDay, date }: TzolkinDayDisplayProps) {
  const { dayNumber, signature, galacticTone, solarSeal, guide, ally, challenge, occult } = tzolkinDay;

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <View style={styles.container}>
      {/* Date and Day Number */}
      <View style={styles.dayNumberContainer}>
        {date && (
          <Text style={styles.dateText}>{formatDate(date)}</Text>
        )}
        <Text style={styles.dayNumber}>Day {dayNumber}</Text>
      </View>

      {/* Galactic Tone */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Galactic Tone</Text>
        <Text style={styles.toneName}>{galacticTone.name}</Text>
        <Text style={styles.toneFunction}>Function: {galacticTone.function}</Text>
        <Text style={styles.tonePower}>Power: {galacticTone.power}</Text>
        <Text style={styles.toneAction}>Action: {galacticTone.action}</Text>
      </View>

      {/* Solar Seal */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Solar Seal</Text>
        <Text style={styles.sealName}>{solarSeal.name}</Text>
        <Text style={styles.sealColor}>Color: {solarSeal.color}</Text>
        <Text style={styles.sealElement}>Element: {solarSeal.element}</Text>
        <Text style={styles.sealPower}>Power: {solarSeal.power}</Text>
        <Text style={styles.sealAction}>Action: {solarSeal.action}</Text>
        <Text style={styles.sealEssence}>Essence: {solarSeal.essence}</Text>
      </View>

      {/* Supporting Seals */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Supporting Seals</Text>
        
        <View style={styles.supportingSeal}>
          <Text style={styles.supportingSealTitle}>Guide</Text>
          <Text style={styles.supportingSealName}>{guide.name}</Text>
          <Text style={styles.supportingSealColor}>{guide.color}</Text>
        </View>

        <View style={styles.supportingSeal}>
          <Text style={styles.supportingSealTitle}>Ally</Text>
          <Text style={styles.supportingSealName}>{ally.name}</Text>
          <Text style={styles.supportingSealColor}>{ally.color}</Text>
        </View>

        <View style={styles.supportingSeal}>
          <Text style={styles.supportingSealTitle}>Challenge</Text>
          <Text style={styles.supportingSealName}>{challenge.name}</Text>
          <Text style={styles.supportingSealColor}>{challenge.color}</Text>
        </View>

        <View style={styles.supportingSeal}>
          <Text style={styles.supportingSealTitle}>Occult</Text>
          <Text style={styles.supportingSealName}>{occult.name}</Text>
          <Text style={styles.supportingSealColor}>{occult.color}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f8f9fa',
  },
  dayNumberContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  dateText: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 8,
    textAlign: 'center',
  },
  dayNumber: {
    fontSize: 18,
    color: '#2c3e50',
    fontWeight: '600',
  },
  section: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 12,
  },
  toneName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#e74c3c',
    marginBottom: 8,
  },
  toneFunction: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  tonePower: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  toneAction: {
    fontSize: 14,
    color: '#666',
  },
  sealName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#3498db',
    marginBottom: 8,
  },
  sealColor: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  sealElement: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  sealPower: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  sealAction: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  sealEssence: {
    fontSize: 14,
    color: '#666',
  },
  supportingSeal: {
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  supportingSealTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4,
  },
  supportingSealName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#34495e',
    marginBottom: 2,
  },
  supportingSealColor: {
    fontSize: 12,
    color: '#7f8c8d',
  },
});

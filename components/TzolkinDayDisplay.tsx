import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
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

  // Map seal names to their image files
  const getSealImage = (sealName: string) => {
    const imageMap: { [key: string]: any } = {
      'Red Dragon': require('~/assets/dragon.png'),
      'White Wind': require('~/assets/wind.png'),
      'Blue Night': require('~/assets/night.png'),
      'Yellow Seed': require('~/assets/seed.png'),
      'Red Serpent': require('~/assets/serpent.png'),
      'White World-Bridger': require('~/assets/worldbridger.png'),
      'Blue Hand': require('~/assets/hand.png'),
      'Yellow Star': require('~/assets/star.png'),
      'Red Moon': require('~/assets/moon.png'),
      'White Dog': require('~/assets/dog.png'),
      'Blue Monkey': require('~/assets/monkey.png'),
      'Yellow Human': require('~/assets/human.png'),
      'Red Skywalker': require('~/assets/skywalker.png'),
      'White Wizard': require('~/assets/wizard.png'),
      'Blue Eagle': require('~/assets/eagle.png'),
      'Yellow Warrior': require('~/assets/warrior.png'),
      'Red Earth': require('~/assets/earth.png'),
      'White Mirror': require('~/assets/mirror.png'),
      'Blue Storm': require('~/assets/storm.png'),
      'Yellow Sun': require('~/assets/sun.png'),
    };
    return imageMap[sealName];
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

      {/* Seal Cross Pattern */}
      <View style={styles.sealCrossContainer}>
        {/* Guide (Top) */}
        <View style={styles.guideContainer}>
          <Text style={styles.sealLabel}>Guide</Text>
          <Image source={getSealImage(guide.name)} style={styles.sealImage} />
          <Text style={styles.sealName}>{guide.name}</Text>
        </View>

        {/* Challenge (Left) and Current Seal (Center) and Ally (Right) */}
        <View style={styles.middleRow}>
          <View style={styles.challengeContainer}>
            <Text style={styles.sealLabel}>Challenge</Text>
            <Image source={getSealImage(challenge.name)} style={styles.sealImage} />
            <Text style={styles.sealName}>{challenge.name}</Text>
          </View>

          <View style={styles.currentSealContainer}>
            <Text style={styles.currentSealLabel}>Current</Text>
            <Image source={getSealImage(solarSeal.name)} style={styles.currentSealImage} />
            <Text style={styles.currentSealName}>{solarSeal.name}</Text>
          </View>

          <View style={styles.allyContainer}>
            <Text style={styles.sealLabel}>Ally</Text>
            <Image source={getSealImage(ally.name)} style={styles.sealImage} />
            <Text style={styles.sealName}>{ally.name}</Text>
          </View>
        </View>

        {/* Occult (Bottom) */}
        <View style={styles.occultContainer}>
          <Text style={styles.sealLabel}>Occult</Text>
          <Image source={getSealImage(occult.name)} style={styles.sealImage} />
          <Text style={styles.sealName}>{occult.name}</Text>
        </View>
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
  // Seal Cross Pattern Styles
  sealCrossContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    alignItems: 'center',
  },
  guideContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  middleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginBottom: 20,
  },
  challengeContainer: {
    alignItems: 'center',
    flex: 1,
  },
  currentSealContainer: {
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 10,
  },
  allyContainer: {
    alignItems: 'center',
    flex: 1,
  },
  occultContainer: {
    alignItems: 'center',
  },
  sealLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 8,
    textAlign: 'center',
  },
  currentSealLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 8,
    textAlign: 'center',
  },
  sealImage: {
    width: 60,
    height: 60,
    marginBottom: 8,
    resizeMode: 'contain',
  },
  currentSealImage: {
    width: 80,
    height: 80,
    marginBottom: 8,
    resizeMode: 'contain',
  },
  sealName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#000000',
    textAlign: 'center',
  },
  currentSealName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000000',
    textAlign: 'center',
  },
});

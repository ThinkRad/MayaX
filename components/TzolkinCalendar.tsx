import React, { useState, useMemo } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Dimensions,
  Image,
  Modal,
  TextInput
} from 'react-native';
import { TzolkinDay, getTzolkinDay, SOLAR_SEALS, GALACTIC_TONES } from '~/lib/tzolkin';

interface TzolkinCalendarProps {
  onDaySelect?: (tzolkinDay: TzolkinDay, date: Date) => void;
}

export function TzolkinCalendar({ onDaySelect }: TzolkinCalendarProps) {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTzolkinDay, setSelectedTzolkinDay] = useState<TzolkinDay | null>(null);
  const [showDayDetails, setShowDayDetails] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  // Generate all 260 Tzolkin days for the current year
  const tzolkinDays = useMemo(() => {
    const days: Array<{ date: Date; tzolkinDay: TzolkinDay | null }> = [];
    const startDate = new Date(currentYear, 0, 1);
    const endDate = new Date(currentYear, 11, 31);
    
    for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
      const tzolkinDay = getTzolkinDay(d);
      days.push({ date: new Date(d), tzolkinDay });
    }
    
    return days;
  }, [currentYear]);

  // Filter days based on search query
  const filteredDays = useMemo(() => {
    if (!searchQuery.trim()) return tzolkinDays;
    
    const query = searchQuery.toLowerCase();
    return tzolkinDays.filter(({ tzolkinDay }) => {
      if (!tzolkinDay) return false;
      return (
        tzolkinDay.signature.toLowerCase().includes(query) ||
        tzolkinDay.solarSeal.name.toLowerCase().includes(query) ||
        tzolkinDay.galacticTone.name.toLowerCase().includes(query) ||
        tzolkinDay.solarSeal.color.toLowerCase().includes(query) ||
        tzolkinDay.solarSeal.element.toLowerCase().includes(query)
      );
    });
  }, [tzolkinDays, searchQuery]);

  // Group days by month for display
  const daysByMonth = useMemo(() => {
    const months: { [key: string]: Array<{ date: Date; tzolkinDay: TzolkinDay | null }> } = {};
    
    filteredDays.forEach(({ date, tzolkinDay }) => {
      const monthKey = `${date.getFullYear()}-${date.getMonth()}`;
      if (!months[monthKey]) {
        months[monthKey] = [];
      }
      months[monthKey].push({ date, tzolkinDay });
    });
    
    return months;
  }, [filteredDays]);

  const handleDayPress = (date: Date, tzolkinDay: TzolkinDay | null) => {
    setSelectedDate(date);
    if (tzolkinDay) {
      setSelectedTzolkinDay(tzolkinDay);
      setShowDayDetails(true);
      onDaySelect?.(tzolkinDay, date);
    }
  };

  const navigateYear = (direction: 'prev' | 'next') => {
    setCurrentYear(prev => direction === 'prev' ? prev - 1 : prev + 1);
  };

  const goToToday = () => {
    const today = new Date();
    setCurrentYear(today.getFullYear());
    setSelectedDate(today);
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

  const getColorForSeal = (sealName: string) => {
    const colorMap: { [key: string]: string } = {
      'Red Dragon': '#e74c3c',
      'White Wind': '#ecf0f1',
      'Blue Night': '#3498db',
      'Yellow Seed': '#f1c40f',
      'Red Serpent': '#e74c3c',
      'White World-Bridger': '#ecf0f1',
      'Blue Hand': '#3498db',
      'Yellow Star': '#f1c40f',
      'Red Moon': '#e74c3c',
      'White Dog': '#ecf0f1',
      'Blue Monkey': '#3498db',
      'Yellow Human': '#f1c40f',
      'Red Skywalker': '#e74c3c',
      'White Wizard': '#ecf0f1',
      'Blue Eagle': '#3498db',
      'Yellow Warrior': '#f1c40f',
      'Red Earth': '#e74c3c',
      'White Mirror': '#ecf0f1',
      'Blue Storm': '#3498db',
      'Yellow Sun': '#f1c40f',
    };
    return colorMap[sealName] || '#95a5a6';
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isSelected = (date: Date) => {
    return date.toDateString() === selectedDate.toDateString();
  };

  const renderDay = ({ date, tzolkinDay }: { date: Date; tzolkinDay: TzolkinDay | null }) => {
    const isCurrentDay = isToday(date);
    const isSelectedDay = isSelected(date);
    
    return (
      <TouchableOpacity
        key={date.toISOString()}
        style={[
          styles.dayContainer,
          isCurrentDay && styles.todayContainer,
          isSelectedDay && styles.selectedContainer,
        ]}
        onPress={() => handleDayPress(date, tzolkinDay)}
      >
        <Text style={[styles.dayNumber, isCurrentDay && styles.todayText]}>
          {date.getDate()}
        </Text>
        {tzolkinDay && (
          <View style={styles.tzolkinInfo}>
            <Text style={styles.dayNumberTzolkin}>
              {tzolkinDay.dayNumber}
            </Text>
            <View style={[styles.colorIndicator, { backgroundColor: getColorForSeal(tzolkinDay.solarSeal.name) }]} />
            <Text style={styles.toneNumber}>
              {tzolkinDay.galacticTone.number}
            </Text>
          </View>
        )}
        {!tzolkinDay && (
          <Text style={styles.dayOutOfTimeText}>DOT</Text>
        )}
      </TouchableOpacity>
    );
  };

  const renderMonth = (monthKey: string, days: Array<{ date: Date; tzolkinDay: TzolkinDay | null }>) => {
    const [year, month] = monthKey.split('-').map(Number);
    const monthName = new Date(year, month).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    
    return (
      <View key={monthKey} style={styles.monthContainer}>
        <Text style={styles.monthTitle}>{monthName}</Text>
        <View style={styles.daysGrid}>
          {days.map(renderDay)}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header Controls */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.navButton} onPress={() => navigateYear('prev')}>
          <Text style={styles.navButtonText}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.yearText}>{currentYear}</Text>
        <TouchableOpacity style={styles.navButton} onPress={() => navigateYear('next')}>
          <Text style={styles.navButtonText}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.todayButton} onPress={goToToday}>
          <Text style={styles.todayButtonText}>Today</Text>
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Text style={styles.searchLabel}>Search Tzolkin Days:</Text>
        <View style={styles.searchInputContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Try: 'Red Dragon', 'Magnetic', 'Fire', 'Blue', etc."
            placeholderTextColor="#7f8c8d"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity
              style={styles.clearButton}
              onPress={() => setSearchQuery('')}
            >
              <Text style={styles.clearButtonText}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
        {searchQuery.length > 0 && (
          <Text style={styles.searchResults}>
            {filteredDays.length} day{filteredDays.length !== 1 ? 's' : ''} found
          </Text>
        )}
      </View>

      {/* Calendar Grid */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {Object.entries(daysByMonth).map(([monthKey, days]) => 
          renderMonth(monthKey, days)
        )}
      </ScrollView>

      {/* Day Details Modal */}
      <Modal
        visible={showDayDetails}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowDayDetails(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedTzolkinDay && (
              <View style={styles.dayDetails}>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>
                    {selectedTzolkinDay.signature}
                  </Text>
                  <TouchableOpacity
                    style={styles.closeButton}
                    onPress={() => setShowDayDetails(false)}
                  >
                    <Text style={styles.closeButtonText}>✕</Text>
                  </TouchableOpacity>
                </View>
                
                <View style={styles.sealDisplay}>
                  <Image 
                    source={getSealImage(selectedTzolkinDay.solarSeal.name)} 
                    style={styles.largeSealImage} 
                  />
                  <Text style={styles.sealName}>{selectedTzolkinDay.solarSeal.name}</Text>
                </View>

                <View style={styles.detailsGrid}>
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Day Number</Text>
                    <Text style={styles.detailValue}>{selectedTzolkinDay.dayNumber}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Galactic Tone</Text>
                    <Text style={styles.detailValue}>{selectedTzolkinDay.galacticTone.name}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Color</Text>
                    <Text style={styles.detailValue}>{selectedTzolkinDay.solarSeal.color}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Element</Text>
                    <Text style={styles.detailValue}>{selectedTzolkinDay.solarSeal.element}</Text>
                  </View>
                </View>

                <Text style={styles.dateText}>
                  {selectedDate.toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </Text>
              </View>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const { width } = Dimensions.get('window');
const daySize = (width - 60) / 7; // 7 days per row with padding

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  navButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#3498db',
    justifyContent: 'center',
    alignItems: 'center',
  },
  navButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  yearText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  todayButton: {
    backgroundColor: '#27ae60',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  todayButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  searchContainer: {
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  searchLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 8,
  },
  searchInputContainer: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchInput: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingRight: 40,
    fontSize: 14,
    backgroundColor: '#f8f9fa',
  },
  clearButton: {
    position: 'absolute',
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#e74c3c',
    justifyContent: 'center',
    alignItems: 'center',
  },
  clearButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  searchResults: {
    fontSize: 12,
    color: '#7f8c8d',
    marginTop: 4,
    fontStyle: 'italic',
  },
  scrollView: {
    flex: 1,
  },
  monthContainer: {
    marginBottom: 24,
  },
  monthTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 8,
    backgroundColor: '#fff',
  },
  dayContainer: {
    width: daySize,
    height: daySize,
    margin: 2,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  todayContainer: {
    borderColor: '#e74c3c',
    borderWidth: 2,
    backgroundColor: '#fdf2f2',
  },
  selectedContainer: {
    borderColor: '#3498db',
    borderWidth: 2,
    backgroundColor: '#f0f8ff',
  },
  dayNumber: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2c3e50',
  },
  todayText: {
    color: '#e74c3c',
    fontWeight: 'bold',
  },
  tzolkinInfo: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    alignItems: 'center',
  },
  dayNumberTzolkin: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#7f8c8d',
  },
  colorIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 1,
  },
  toneNumber: {
    fontSize: 6,
    color: '#7f8c8d',
    marginTop: 1,
  },
  dayOutOfTimeText: {
    fontSize: 8,
    color: '#e74c3c',
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 16,
    margin: 20,
    maxHeight: '80%',
    width: '90%',
  },
  dayDetails: {
    padding: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    flex: 1,
  },
  closeButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#e74c3c',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  sealDisplay: {
    alignItems: 'center',
    marginBottom: 20,
  },
  largeSealImage: {
    width: 100,
    height: 100,
    marginBottom: 12,
  },
  sealName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
  },
  detailItem: {
    width: '50%',
    padding: 8,
  },
  detailLabel: {
    fontSize: 12,
    color: '#7f8c8d',
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
  },
  dateText: {
    fontSize: 14,
    color: '#7f8c8d',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

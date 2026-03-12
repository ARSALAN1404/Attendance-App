import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView, 
  ScrollView, 
  TouchableOpacity, 
  FlatList 
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

// --- DATA SOURCE (Task J.1: 20 Records) ---
const attendanceData = [
  { id: '1', course: 'Mobile Programming', date: '2023-10-23', status: 'Present' },
  { id: '2', course: 'Web Development', date: '2023-10-22', status: 'Absent' },
  { id: '3', course: 'Database Systems', date: '2023-10-21', status: 'Present' },
  { id: '4', course: 'UI/UX Design', date: '2023-10-20', status: 'Present' },
  { id: '5', course: 'Data Science', date: '2023-10-19', status: 'Absent' },
  { id: '6', course: 'Cyber Security', date: '2023-10-18', status: 'Present' },
  { id: '7', course: 'Artificial Intelligence', date: '2023-10-17', status: 'Present' },
  { id: '8', course: 'Cloud Computing', date: '2023-10-16', status: 'Present' },
  { id: '9', course: 'Mobile Programming', date: '2023-10-15', status: 'Absent' },
  { id: '10', course: 'Web Development', date: '2023-10-14', status: 'Present' },
  { id: '11', course: 'Database Systems', date: '2023-10-13', status: 'Present' },
  { id: '12', course: 'UI/UX Design', date: '2023-10-12', status: 'Absent' },
  { id: '13', course: 'Data Science', date: '2023-10-11', status: 'Present' },
  { id: '14', course: 'Cyber Security', date: '2023-10-10', status: 'Present' },
  { id: '15', course: 'Artificial Intelligence', date: '2023-10-09', status: 'Present' },
  { id: '16', course: 'Cloud Computing', date: '2023-10-08', status: 'Absent' },
  { id: '17', course: 'Mobile Programming', date: '2023-10-07', status: 'Present' },
  { id: '18', course: 'Web Development', date: '2023-10-06', status: 'Present' },
  { id: '19', course: 'Database Systems', date: '2023-10-05', status: 'Present' },
  { id: '20', course: 'UI/UX Design', date: '2023-10-04', status: 'Present' },
];

const Home = () => {
  // Task J.4: Logic Summary
  const presentCount = attendanceData.filter(item => item.status === 'Present').length;
  const absentCount = attendanceData.filter(item => item.status === 'Absent').length;

  // Task J.5: Render Item
  const renderItem = ({ item }) => (
    <View style={styles.historyCard}>
      <View>
        <Text style={styles.historyCourse}>{item.course}</Text>
        <Text style={styles.historyDate}>{item.date}</Text>
      </View>
      <View style={styles.statusContainer}>
        <MaterialIcons 
          name={item.status === 'Present' ? 'check-circle' : 'cancel'} 
          size={18} 
          color={item.status === 'Present' ? '#4CAF50' : '#F44336'} 
        />
        <Text style={[styles.statusText, { color: item.status === 'Present' ? '#4CAF50' : '#F44336' }]}>
          {item.status}
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        
        <Text style={styles.title}>Attendance App</Text>

        {/* Task J.2: Student Card */}
        <View style={styles.studentCard}>
          <MaterialIcons name="account-circle" size={60} color="#2196F3" />
          <View style={styles.studentDetails}>
            <Text style={styles.studentName}>Arsalan Muflih Zakaria</Text>
            <Text style={styles.studentInfo}>NIM: 0920240024</Text>
            <Text style={styles.studentInfo}>Class: TRPL 2 B</Text>
          </View>
        </View>

        {/* Section: Today's Class */}
        <View style={styles.classCard}>
          <Text style={styles.sectionTitle}>Today's Class</Text>
          <Text style={styles.courseName}>Mobile Programming</Text>
          <Text style={styles.courseTime}>08:00 AM - 10:30 AM</Text>
          <TouchableOpacity style={styles.checkInButton}>
            <Text style={styles.buttonText}>CHECK IN</Text>
          </TouchableOpacity>
        </View>

        {/* Task J.3: Upcoming Class */}
        <View style={styles.upcomingCard}>
          <Text style={styles.sectionTitle}>Upcoming Class</Text>
          <View style={styles.upcomingItem}>
            <MaterialIcons name="event" size={20} color="#FF9800" />
            <View style={{marginLeft: 10}}>
              <Text style={styles.courseName}>Web Development</Text>
              <Text style={styles.courseTime}>Tomorrow, 10:00 AM</Text>
            </View>
          </View>
        </View>

        {/* Task J.4: Attendance Summary */}
        <View style={styles.summarySection}>
          <Text style={styles.sectionTitle}>Attendance Summary</Text>
          <View style={styles.summaryRow}>
            <View style={[styles.summaryBox, {backgroundColor: '#E8F5E9'}]}>
              <Text style={styles.summaryLabel}>Present</Text>
              <Text style={[styles.summaryCount, {color: '#4CAF50'}]}>{presentCount}</Text>
            </View>
            <View style={[styles.summaryBox, {backgroundColor: '#FFEBEE'}]}>
              <Text style={styles.summaryLabel}>Absent</Text>
              <Text style={[styles.summaryCount, {color: '#F44336'}]}>{absentCount}</Text>
            </View>
          </View>
        </View>

        {/* Section: History */}
        <Text style={styles.sectionTitle}>Attendance History</Text>
        <FlatList
          data={attendanceData}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          scrollEnabled={false} 
        />

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F5F5F5' },
  container: { padding: 20 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#333', marginBottom: 20 },
  studentCard: { 
    flexDirection: 'row', backgroundColor: '#FFF', padding: 15, 
    borderRadius: 12, alignItems: 'center', marginBottom: 20,
    elevation: 3 
  },
  studentDetails: { marginLeft: 15 },
  studentName: { fontSize: 18, fontWeight: 'bold' },
  studentInfo: { fontSize: 14, color: '#666' },
  classCard: { backgroundColor: '#FFF', padding: 20, borderRadius: 12, marginBottom: 20, elevation: 3 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
  courseName: { fontSize: 16, fontWeight: 'bold', color: '#2196F3' },
  courseTime: { fontSize: 14, color: '#666', marginBottom: 15 },
  checkInButton: { backgroundColor: '#2196F3', padding: 12, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#FFF', fontWeight: 'bold' },
  upcomingCard: { backgroundColor: '#FFF', padding: 15, borderRadius: 12, marginBottom: 20, elevation: 2 },
  upcomingItem: { flexDirection: 'row', alignItems: 'center' },
  summarySection: { marginBottom: 20 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between' },
  summaryBox: { flex: 0.48, padding: 15, borderRadius: 12, alignItems: 'center' },
  summaryLabel: { fontSize: 14, color: '#555' },
  summaryCount: { fontSize: 22, fontWeight: 'bold' },
  historyCard: { 
    flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#FFF',
    padding: 15, borderRadius: 10, marginBottom: 10, alignItems: 'center' 
  },
  historyCourse: { fontSize: 15, fontWeight: 'bold' },
  historyDate: { fontSize: 12, color: '#888' },
  statusContainer: { flexDirection: 'row', alignItems: 'center' },
  statusText: { marginLeft: 5, fontSize: 14, fontWeight: 'bold' }
});

export default Home;
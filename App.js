// import { StatusBar } from "expo-status-bar";
// import { StyleSheet, Text, View } from 'react-native';

// export default function App() {
//   return (
//     <View style={styles.container}>
//         <Text style={styles.title}>Attendance App</Text>
//         <Text style={styles.name}>Arsalan Muflih Zakaria</Text>
//         <StatusBar style="auto" />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#00ffd5',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   title: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     color: '#333', 
//   },
//   name: {
//     fontSize: 16,
//     color: '#666', 
//     marginTop: 5,
//   },
// });

import React from 'react';
import Home from './pages/Home';

export default function App() {
  return <Home />;
}
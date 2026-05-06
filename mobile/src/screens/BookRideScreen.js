import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

const BookRideScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.title}>Book a Ride</Text>
        <Text style={styles.text}>Select your pickup and dropoff locations</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  section: {
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  text: {
    fontSize: 14,
    color: '#666',
  },
});

export default BookRideScreen;

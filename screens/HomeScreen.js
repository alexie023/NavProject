import React from 'react';
import { View, Text, Button, StyleSheet, ScrollView, Image } from 'react-native';

export default function HomeScreen({ navigation, route }) {
  const username = route.params?.user || 'Guest';

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        <Image
          source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }} // Replace with your image or local asset
          style={styles.logo}
        />
        <Text style={styles.welcome}>Welcome, {username}!</Text>
        <Button title="Go back to Login" onPress={() => navigation.goBack()} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1, justifyContent: 'center', alignItems: 'center'
  },
  container: {
    alignItems: 'center', padding: 20
  },
  logo: {
    width: 100, height: 100, marginBottom: 20
  },
  welcome: {
    fontSize: 20, marginBottom: 20
  }
});
import React from 'react';
import { View, Text, Image, ImageBackground, ScrollView, FlatList } from 'react-native';
import { Link } from '@react-navigation/native';
import lists from './data.json';

const logoImage = require('./assets/image.jpg');
const orangeImage = require('./assets/oranges.jpg');

export default function HomeScreen() {

  return (
    <ScrollView
      style={{ backgroundColor: "plum" }}
      contentContainerStyle={{ padding: 60, alignItems: "center" }}
    >

      <Image
        source={logoImage}
        style={{ width: 300, height: 200 }}
      />

      <Text style={{ color: "brown", fontSize: 24, fontWeight: "bold" }}>
        ABC SHOP
      </Text>

      <View style={{
        width: 300,
        height: 200,
        backgroundColor: "green",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 20,
        gap: 20
      }}>

        <Text style={{ color: "yellow" }}>
          <Text style={{ color: "white" }}>Welcome to </Text>
          Fruit Shop
        </Text>

        <Image source={orangeImage} style={{ width: 100, height: 100 }} />

        {/* Navigation Link */}
       <Link screen="Details" params={{}}>
  Go to Details Screen
</Link>

      </View>

      <FlatList
        data={lists}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={{
            backgroundColor: "white",
            padding: 16,
            width: 300,
            height: 100,
            borderRadius: 8,
            justifyContent: "center",
            alignItems: "center",
            marginVertical: 16,
            borderWidth: 1
          }}>
            <Text>{item.type}</Text>
            <Text>{item.name}</Text>
          </View>
        )}
      />

    </ScrollView>
  );
}
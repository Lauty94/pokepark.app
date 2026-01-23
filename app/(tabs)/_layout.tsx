import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/common/icon-symbol.ios';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from "@expo/vector-icons";

export default function TabLayout() {
  const colorScheme = useColorScheme();

 return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons name="home" size={24} color={focused ? "#00ff88" : "#999"} />
          ),
        }}
      />

      <Tabs.Screen
        name="skateparks"
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons name="map" size={24} color={focused ? "#00ff88" : "#999"} />
          ),
        }}
      />

      <Tabs.Screen
        name="news"
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons name="calendar" size={24} color={focused ? "#00ff88" : "#999"} />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons name="person" size={24} color={focused ? "#00ff88" : "#999"} />
          ),
        }}
      />
    </Tabs>
  );
}
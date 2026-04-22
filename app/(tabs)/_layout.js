import React from 'react';
import { Tabs } from 'expo-router';
import { View, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../../src/constants/theme';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.accent,
        tabBarInactiveTintColor: COLORS.tabBarInactive,
        tabBarShowLabel: true,
        tabBarLabelStyle: {
          fontFamily: 'Inter_500Medium',
          fontSize: 11,
          marginTop: -2,
          marginBottom: Platform.OS === 'ios' ? 0 : 8,
        },
        tabBarStyle: {
          backgroundColor: COLORS.primary,
          borderTopWidth: 1,
          borderTopColor: COLORS.divider,
          height: SIZES.tabBarHeight + (Platform.OS === 'ios' ? 20 : 0),
          paddingTop: 8,
          paddingBottom: Platform.OS === 'ios' ? 24 : 8,
          elevation: 0,
          shadowOpacity: 0,
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
        },
        tabBarItemStyle: {
          paddingVertical: 4,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused, color }) => (
            <View style={focused && styles.activeIconContainer}>
              <Ionicons name={focused ? 'home' : 'home-outline'} size={22} color={focused ? COLORS.accent : color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="analytics"
        options={{
          title: 'Analytics',
          tabBarIcon: ({ focused, color }) => (
            <View style={focused && styles.activeIconContainer}>
              <Ionicons name={focused ? 'bar-chart' : 'bar-chart-outline'} size={22} color={focused ? COLORS.accent : color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="budget"
        options={{
          title: 'Budget',
          tabBarIcon: ({ focused, color }) => (
            <View style={focused && styles.activeIconContainer}>
              <Ionicons name={focused ? 'pie-chart' : 'pie-chart-outline'} size={22} color={focused ? COLORS.accent : color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused, color }) => (
            <View style={focused && styles.activeIconContainer}>
              <Ionicons name={focused ? 'person' : 'person-outline'} size={22} color={focused ? COLORS.accent : color} />
            </View>
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  activeIconContainer: {
    backgroundColor: COLORS.accentSoft,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
});

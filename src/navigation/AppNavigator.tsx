import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import DashboardScreen from '../screens/app/DashboardScreen';
import TransactionsScreen from '../screens/app/TransactionsScreen';
import AddTransactionScreen from '../screens/app/AddTransactionScreen';
import CategoriesScreen from '../screens/app/CategoriesScreen';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: true,
        tabBarIcon: ({ color, size }) => {
          let iconName = 'help-circle';

          if (route.name === 'Dashboard') {
            iconName = 'view-dashboard';
          } else if (route.name === 'Transactions') {
            iconName = 'swap-horizontal';
          } else if (route.name === 'Add') {
            iconName = 'plus-circle';
          } else if (route.name === 'Categories') {
            iconName = 'shape';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Transactions" component={TransactionsScreen} options={{ title: 'All Transactions' }} />
      <Tab.Screen name="Add" component={AddTransactionScreen} options={{ title: 'Add New' }} />
      <Tab.Screen name="Categories" component={CategoriesScreen} />
    </Tab.Navigator>
  );
}

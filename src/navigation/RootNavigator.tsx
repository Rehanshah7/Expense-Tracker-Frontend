import React from 'react';
import { useAuthStore } from '../store/useAuthStore';
import AuthNavigator from './AuthNavigator';
import AppNavigator from './AppNavigator';

export default function RootNavigator() {
  const token = useAuthStore((state) => state.token);

  return token ? <AppNavigator /> : <AuthNavigator />;
}

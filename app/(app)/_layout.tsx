import { Redirect, Tabs } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';

import { AddressDrawer } from '../../components/AddressDrawer';
import CustomTabBar from '../../components/navigation/CustomTabBar';
import { ROUTES } from '../../constants/routes';
import useAddressStore from '../../features/address/store/useAddressStore';
import useAuthStore from '../../features/auth/store/useAuthStore';

export default function AppLayout() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const isLoading = useAuthStore((s) => s.isLoading);
  const showAddressDrawer = useAddressStore((s) => s.showWelcomeDrawer);
  const closeAddressDrawer = useAddressStore((s) => s.closeWelcomeDrawer);

  if (isLoading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator size="large" color="#fc6b2b" />
      </View>
    );
  }

  if (!isAuthenticated) {
    return <Redirect href={ROUTES.SIGN_IN} />;
  }

  return (
    <View style={{ flex: 1 }}>
      <Tabs
        tabBar={(props) => <CustomTabBar {...props} />}
        screenOptions={{ headerShown: false }}
      >
        <Tabs.Screen
          name="home"
          options={{ title: 'Inicio', tabBarLabel: 'Inicio' }}
        />
        <Tabs.Screen
          name="orders"
          options={{ title: 'Pedidos', tabBarLabel: 'Pedidos' }}
        />
        <Tabs.Screen
          name="profile"
          options={{ title: 'Perfil', tabBarLabel: 'Perfil' }}
        />
      </Tabs>
      {showAddressDrawer && (
        <AddressDrawer onClose={closeAddressDrawer} />
      )}
    </View>
  );
}

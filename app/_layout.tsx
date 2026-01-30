import { Icon, Label, NativeTabs } from "expo-router/unstable-native-tabs";

const TabsLayout = () => (
  <NativeTabs>
    <NativeTabs.Trigger name="index">
      <Label>Главная</Label>
      <Icon sf="house.fill" drawable="custom_android_drawable" />
    </NativeTabs.Trigger>
    <NativeTabs.Trigger name="settings">
      <Icon sf="gear" drawable="custom_settings_drawable" />
      <Label>Настройки</Label>
    </NativeTabs.Trigger>
  </NativeTabs>
);

export default TabsLayout;

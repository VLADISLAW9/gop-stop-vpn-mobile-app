import { Image } from "expo-image";
import { useState } from "react";
import { StyleSheet, Switch, Text, View } from "react-native";

const Index = () => {
  const [isVpnEnabled, setIsVpnEnabled] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const toggleVpn = () => {
    setIsLoading(true);

    setTimeout(() => {
      setIsVpnEnabled((state) => !state);
      setIsLoading(false);
    }, 1000);
  };

  const connectionStatusColor = isLoading
    ? "#FF9500"
    : isVpnEnabled
      ? "#34C759"
      : "#FF3B30";

  const connectionStatusText = isLoading
    ? "..."
    : isVpnEnabled
      ? "Подключен"
      : "Отключен";

  const vpnImageSrc = isVpnEnabled
    ? require("../assets/images/gopnik-smile.png")
    : require("../assets/images/gopnik-cry.png");

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.heading}>Главная</Text>
        <View style={styles.statusRow}>
          <View
            style={[
              styles.statusCircle,
              {
                backgroundColor: connectionStatusColor,
              },
            ]}
          />
          <Text style={styles.status}>{connectionStatusText}</Text>
        </View>
        <View style={styles.main}>
          <Image
            source={vpnImageSrc}
            style={styles.vpnStatusImage}
            contentFit="contain"
          />
          <Switch
            disabled={isLoading}
            style={styles.switch}
            onValueChange={toggleVpn}
            value={isVpnEnabled}
          />
        </View>
      </View>
    </View>
  );
};

export default Index;

const styles = StyleSheet.create({
  vpnStatusImage: {
    marginTop: 50,
    width: 200,
    height: 200,
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 10,
  },
  statusCircle: {
    width: 14,
    height: 14,
    borderRadius: 14 / 2,
    marginRight: 8,
  },
  status: {
    marginTop: 10,
    marginBottom: 10,
  },
  heading: {
    fontSize: 30,
    fontWeight: "600",
  },
  switch: {
    transform: [{ scaleX: 1.5 }, { scaleY: 1.5 }],
  },
  container: {
    display: "flex",
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  main: {
    display: "flex",
    alignItems: "center",
    backgroundColor: "#fbf9f9",
    borderRadius: 40,
    width: 350,
    height: 400,
  },
});

import { useState } from "react";
import {
  Alert,
  Button,
  FlatList,
  Platform,
  Pressable,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const themes = {
  light: {
    bg: "#eaf2ff",
    card: "#ffffff",
    text: "#0b1b3a",
    sub: "#5b6b8c",
    accent: "#0066ff",
    border: "#bcd0f5",
    inputBg: "#f4f8ff",
  },
  dark: {
    bg: "#050816",
    card: "#0d1430",
    text: "#e6f1ff",
    sub: "#7f93c4",
    accent: "#00e5ff",
    border: "#1c2a5e",
    inputBg: "#080e26",
  },
};

const mono = Platform.select({ ios: "Menlo", android: "monospace" });

const foods = [
  { id: "1", name: "Adobo" },
  { id: "2", name: "Sinigang" },
  { id: "3", name: "Lechon" },
  { id: "4", name: "Pancit" },
  { id: "5", name: "Halo-halo" },
];

export default function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [count, setCount] = useState(0);
  const [darkMode, setDarkMode] = useState(false);

  const t = darkMode ? themes.dark : themes.light;
  const cardStyle = [
    styles.card,
    { backgroundColor: t.card, borderColor: t.border, shadowColor: t.accent },
  ];
  const inputStyle = [
    styles.input,
    { backgroundColor: t.inputBg, borderColor: t.border, color: t.text },
  ];

  const showAlert = () => {
    Alert.alert("SYSTEM ALERT", "Access granted. Welcome to the Nexus.", [
      { text: "OK" },
    ]);
  };

  const header = (
    <View>
      <Text style={[styles.kicker, { color: t.accent }]}>● SYSTEM ONLINE</Text>
      <Text style={[styles.title, { color: t.text }]}>LAB 7</Text>
      <Text style={[styles.subtitle, { color: t.sub }]}>
        Input and interaction control panel
      </Text>

      {/* 01 IDENTITY */}
      <View style={cardStyle}>
        <Text style={[styles.section, { color: t.accent }]}>01 / IDENTITY</Text>

        <Text style={[styles.label, { color: t.sub }]}>NAME</Text>
        <TextInput
          style={inputStyle}
          placeholder="Enter your name"
          placeholderTextColor={t.sub}
          value={name}
          onChangeText={setName}
        />
        <Text style={[styles.greeting, { color: t.text }]}>
          {`> Hello, ${name}!`}
        </Text>

        <Text style={[styles.label, { color: t.sub }]}>AGE</Text>
        <TextInput
          style={inputStyle}
          placeholder="Enter your age"
          placeholderTextColor={t.sub}
          keyboardType="numeric"
          value={age}
          onChangeText={setAge}
        />
      </View>

      {/* 02 COUNTER */}
      <View style={cardStyle}>
        <Text style={[styles.section, { color: t.accent }]}>02 / COUNTER</Text>

        <View style={styles.counterRow}>
          <Button title="−" color={t.accent} onPress={() => setCount(count - 1)} />
          <Text
            style={[
              styles.count,
              { color: t.text, textShadowColor: t.accent },
            ]}
          >
            {count}
          </Text>
          <Button title="+" color={t.accent} onPress={() => setCount(count + 1)} />
        </View>

        <Pressable
          onPress={() => setCount(0)}
          style={({ pressed }) => [
            styles.resetBtn,
            {
              borderColor: t.accent,
              backgroundColor: pressed ? t.accent : "transparent",
            },
          ]}
        >
          {({ pressed }) => (
            <Text
              style={[
                styles.resetText,
                { color: pressed ? t.bg : t.accent },
              ]}
            >
              RESET COUNTER //
            </Text>
          )}
        </Pressable>
      </View>

      {/* 03 INTERFACE */}
      <View style={cardStyle}>
        <Text style={[styles.section, { color: t.accent }]}>03 / INTERFACE</Text>

        <View style={styles.switchRow}>
          <Text style={[styles.switchLabel, { color: t.text }]}>
            Dark Mode
          </Text>
          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{ false: "#b8c4e0", true: t.accent }}
            thumbColor="#ffffff"
          />
        </View>

        <View style={[styles.alertWrap, { borderColor: t.border }]}>
          <Button title="Show Alert" color={t.accent} onPress={showAlert} />
        </View>
      </View>

      <Text style={[styles.section, styles.foodTitle, { color: t.accent }]}>
        04 / FAVORITE FOODS
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: t.bg }]}>
      <StatusBar barStyle={darkMode ? "light-content" : "dark-content"} />

      <FlatList
        data={foods}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <View style={[styles.foodRow, { backgroundColor: t.card, borderColor: t.border }]}>
            <Text style={[styles.foodIndex, { color: t.accent }]}>
              {String(index + 1).padStart(2, "0")}
            </Text>
            <Text style={[styles.foodName, { color: t.text }]}>{item.name}</Text>
          </View>
        )}
        ListHeaderComponent={header}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    padding: 16,
    paddingBottom: 40,
  },
  kicker: {
    fontFamily: mono,
    fontSize: 12,
    letterSpacing: 2,
    marginTop: 8,
  },
  title: {
    fontFamily: mono,
    fontSize: 34,
    fontWeight: "bold",
    letterSpacing: 3,
    marginTop: 4,
  },
  subtitle: {
    fontSize: 14,
    marginTop: 2,
    marginBottom: 8,
  },
  card: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    marginTop: 14,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  section: {
    fontFamily: mono,
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 2,
    marginBottom: 10,
  },
  label: {
    fontFamily: mono,
    fontSize: 11,
    letterSpacing: 1.5,
    marginTop: 10,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    fontSize: 16,
  },
  greeting: {
    fontFamily: mono,
    fontSize: 15,
    marginTop: 10,
  },
  counterRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  count: {
    fontFamily: mono,
    fontSize: 44,
    fontWeight: "bold",
    marginHorizontal: 28,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 12,
  },
  resetBtn: {
    marginTop: 14,
    borderWidth: 1.5,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
  },
  resetText: {
    fontFamily: mono,
    fontSize: 14,
    fontWeight: "bold",
    letterSpacing: 2,
  },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  switchLabel: {
    fontSize: 16,
    fontWeight: "600",
  },
  alertWrap: {
    marginTop: 14,
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 4,
  },
  foodTitle: {
    marginTop: 24,
    marginBottom: 4,
  },
  foodRow: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginTop: 8,
  },
  foodIndex: {
    fontFamily: mono,
    fontSize: 16,
    fontWeight: "bold",
    marginRight: 14,
  },
  foodName: {
    fontSize: 17,
  },
});
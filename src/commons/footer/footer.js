import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import { Linking, Pressable, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

function Footer() {
  const openInst = () => {
    Linking.openURL(
      "https://www.instagram.com/sova_dev?igsh=NWFjNGlmcWVyYXBv&utm_source=qr"
    );
  };
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Бажаєш збільшити стату?</Text>
      <Pressable style={styles.contacts} onPress={openInst}>
        <Text style={styles.name}>Ivan Savchenko</Text>
        <FontAwesomeIcon icon={faInstagram} color={"black"} />
      </Pressable>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  calendar: {
    height: 250,
    backgroundColor: "white",
  },
  calendarContainer: {
    padding: 5,
  },
  title: {
    fontSize: 24,
    color: "#000",
    fontWeight: 900,
    textAlign: "center",
    padding: 10,
  },
  name: {
    fontSize: 12,
    color: "#000",
    fontWeight: 400,
    padding: 10,
  },
  contacts: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  donate: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    marginBottom: 20,
  },
  donateItem: {
    alignItems: "center",
  },
  donateName: {
    fontSize: 20,
    color: "#000",
    fontWeight: 900,
    textAlign: "center",
    padding: 10,
  },
});
export default Footer;

import {
  faArrowLeft,
  faArrowRight,
  faHome,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

function Footer() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Бажаєш збільшити стату?</Text>
      <View style={styles.donate}>
        <FontAwesomeIcon icon={faArrowLeft} color={"black"} />
        <View style={styles.donateItem}>
          <FontAwesomeIcon icon={faHome} color={"black"} />
          <Text style={styles.donateName}>Повернись живим</Text>
        </View>
        <FontAwesomeIcon icon={faArrowRight} color={"black"} />
      </View>
      <View style={styles.lang}></View>
      <View style={styles.contacts}>
        <Text style={styles.name}>Ivan Savchenko</Text>
        <FontAwesomeIcon icon={faHome} color={"black"} />
      </View>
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

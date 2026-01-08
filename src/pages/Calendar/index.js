import { LinearGradient } from "expo-linear-gradient";
import { useEffect } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { statistics, warInfo } from "../../api/index";
import CalendarItem from "./commons/CalendarItem";
import DateInfo from "./commons/DateInfo";

function CalendarPage() {
  useEffect(() => {
    const getData = async () => {
      await warInfo();
      await statistics();
    };

    getData();
  }, []);

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={["#0057b8", "#fff", "#ffd600"]}
        start={{ x: 1, y: 0 }}
        end={{ x: 0, y: 1 }}
        locations={[0, 0.5, 1]}
        style={StyleSheet.absoluteFill} // Градієнт на весь екран
      />
      <CalendarItem />
      <DateInfo />
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
export default CalendarPage;

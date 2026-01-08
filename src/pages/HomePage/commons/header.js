import { StyleSheet, Text, View } from "react-native";
import { useSelector } from "react-redux";

function Header() {
  const infoSelector = useSelector((state) => state.info);
  console.log("infoSelector", infoSelector);

  const now = new Date();
  const month = now.getMonth();
  const day = now.getDate();
  const monthName = [
    "січня",
    "лютого",
    "березня",
    "квітня",
    "травня",
    "червня",
    "липень",
    "серпень",
    "вересня",
    "жовтня",
    "листопада",
    "грудня",
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Генеральний штаб ЗС України інформує</Text>
      <Text style={styles.titleBig}>
        Загальні бойові втрати російського окупанта
      </Text>
      <View style={styles.dateData}>
        <Text style={styles.dayCounter}>
          {infoSelector.current_day} день війни
        </Text>
        <Text style={styles.date}>
          {day} {monthName[month]}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 15,
  },
  title: {
    fontSize: 18,
    color: "#000",
  },
  titleBig: {
    fontSize: 24,
    color: "Black",
    fontWeight: 900,
  },
  dayCounter: {
    fontSize: 15,
  },
  dateData: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
});

export default Header;

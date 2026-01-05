import { StyleSheet, Text, View } from "react-native";
import { SvgUri } from "react-native-svg";

export default function StatsItem({ stats, increase, terms }) {
  return (
    <View style={styles.itemContainer}>
      <SvgUri width={"90px"} height={"100px"} uri={terms.icon} />
      <View style={styles.infoContainer}>
        <View style={styles.statsContainer}>
          <Text style={styles.summaryStats}>{stats}</Text>
          <Text style={styles.dailyStats}>(+{increase})</Text>
        </View>
        <Text style={styles.description}>{terms.title}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  itemContainer: {
    display: "flex",
    flexDirection: "row",
    gap: 15,
    marginTop: 10,
    borderBottomWidth: 1,
    padding: 10,
  },
  statsImage: {
    height: 90,
    width: 90,
  },
  infoContainer: {
    alignItems: "center",
    flex: 1,
  },
  statsContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  summaryStats: {
    fontSize: 35,
    fontWeight: 500,
  },
  dailyStats: {
    fontSize: 20,
    fontWeight: 400,
  },
  description: {
    fontSize: 18,
    fontWeight: 300,
    margin: 10,
    flexBasis: "100%",
    flexWrap: "wrap",
    textAlign: "center",
  },
});

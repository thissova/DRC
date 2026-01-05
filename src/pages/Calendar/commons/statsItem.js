import { StyleSheet, Text, View } from "react-native";
import { SvgUri } from "react-native-svg";

export default function StatsItemDay({ stats, increase, terms }) {
  return (
    <View style={styles.itemContainer}>
      <SvgUri
        style={styles.statsImage}
        width={"60px"}
        height={"45px"}
        uri={terms.icon}
      />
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
    alignItems: "center",
    flexDirection: "column",
    marginTop: 5,
    marginLeft: 10,
    padding: 10,
    minWidth: 150,
    flex: 1,
    borderWidth: 1,
    height: 120,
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
    fontSize: 15,
    fontWeight: 700,
  },
  dailyStats: {
    fontSize: 13,
    fontWeight: 400,
  },
  description: {
    fontSize: 12,
    fontWeight: 300,
    margin: 5,
    textAlign: "center",
  },
});

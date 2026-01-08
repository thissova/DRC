import { LinearGradient } from "expo-linear-gradient";
import { useEffect } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useDispatch } from "react-redux";
import { statistics } from "../../api/statistics";
import { warInfo } from "../../api/warInfo";
import Footer from "../../commons/footer/footer";
import { changeInfo } from "../../redux/infoSlice";
import { addStats } from "../../redux/statsSlice";
import Header from "./commons/header";
import Stats from "./commons/stats";

function HomePage() {
  const dispatch = useDispatch();
  useEffect(() => {
    const fetchData = async () => {
      const resInfo = await warInfo();
      const resStats = await statistics();
      if (resInfo) dispatch(changeInfo(resInfo));
      if (resStats) dispatch(addStats(resStats));
    };
    fetchData();
  }, [dispatch]);

  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={["#0057b8", "#fff", "#ffd600"]}
        start={{ x: 1, y: 0 }}
        end={{ x: 0, y: 1 }}
        locations={[0, 0.5, 1]}
        style={StyleSheet.absoluteFill} // Градієнт на весь екран
      />

      {/* ScrollView дозволить гортати список іконок */}
      <ScrollView
        contentContainerStyle={{
          paddingTop: insets.top, // Відступ під "чубчик"
          paddingBottom: insets.bottom, // Відступ знизу
          paddingHorizontal: 15,
        }}
      >
        <Header />
        <Stats />
        <Footer />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default HomePage;

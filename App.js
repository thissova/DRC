import { faCalendar } from "@fortawesome/free-solid-svg-icons";
import { faHome } from "@fortawesome/free-solid-svg-icons/faHome";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStaticNavigation } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Provider } from "react-redux";
import CalendarPage from "./src/pages/Calendar";
import HomePage from "./src/pages/HomePage";
import { store } from "./src/redux/store";

const MyTabs = createBottomTabNavigator({
  screens: {
    Home: {
      screen: HomePage,
      options: {
        tabBarIcon: ({ color }) => {
          return <FontAwesomeIcon icon={faHome} color={color} />;
        },
        title: "Головна",
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#ffd600",
        },
      },
    },
    Calendar: {
      screen: CalendarPage,
      options: {
        tabBarIcon: ({ color }) => {
          return <FontAwesomeIcon icon={faCalendar} color={color} />;
        },
        title: "Календар",
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#ffd600",
        },
      },
    },
  },
});

const RootStack = createNativeStackNavigator({
  initialRouteName: "MainTabs",
  screens: {
    MainTabs: {
      screen: MyTabs,
      options: {
        headerShown: false,
      },
    },
  },
});

const Navigation = createStaticNavigation(RootStack);

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <Navigation />
      </SafeAreaProvider>
    </Provider>
  );
}

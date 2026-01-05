import { useState } from "react";
import { StyleSheet } from "react-native";
import { Calendar } from "react-native-calendars";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch } from "react-redux";
import { changeDate } from "../../../redux/dateSlice";

function CalendarItem() {
  const [selected, setSelected] = useState("");
  const dispatch = useDispatch();

  return (
    <SafeAreaView style={styles.calendarContainer}>
      <Calendar
        style={styles.calendar}
        onDayPress={(date) => {
          setSelected(date.dateString);
          dispatch(changeDate(date.dateString));
        }}
        markedDates={{
          [selected]: {
            selected: true,
            disableTouchEvent: true,
          },
        }}
      />
      {/* <View></View> */}
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  calendar: {
    height: 250,
    backgroundColor: "white",
    marginBottom: 70,
  },
  calendarContainer: {
    padding: 5,
  },
  calendarDay: {
    fontSize: 24,
    color: "#fff",
    fontWeight: 900,
    textAlign: "center",
    padding: 10,
  },
});
export default CalendarItem;

import { ScrollView } from "react-native";
import { useSelector } from "react-redux";
import StatsItem from "./statsItem";

const terms = {
  message: "The data were fetched successfully.",
  data: {
    personnel_units: {
      title: "Personnel units",
      icon: "https://russianwarship.rip/images/icons/icon-people.svg",
    },
    tanks: {
      title: "Tanks",
      icon: "https://russianwarship.rip/images/icons/icon-tank.svg",
    },
    armoured_fighting_vehicles: {
      title: "Armoured fighting vehicles",
      icon: "https://russianwarship.rip/images/icons/icon-bbm.svg",
    },
    artillery_systems: {
      title: "Artillery systems",
      icon: "https://russianwarship.rip/images/icons/icon-art.svg",
    },
    mlrs: {
      title: "Multiple Launch Rocket System",
      icon: "https://russianwarship.rip/images/icons/icon-rszv.svg",
    },
    aa_warfare_systems: {
      title: "Anti-aircraft warfare systems",
      icon: "https://russianwarship.rip/images/icons/icon-ppo.svg",
    },
    planes: {
      title: "Planes",
      icon: "https://russianwarship.rip/images/icons/icon-plane.svg",
    },
    helicopters: {
      title: "Helicopters",
      icon: "https://russianwarship.rip/images/icons/icon-helicopter.svg",
    },
    vehicles_fuel_tanks: {
      title: "Vehicles and fuel tanks",
      icon: "https://russianwarship.rip/images/icons/icon-auto.svg",
    },
    warships_cutters: {
      title: "Warships and cutters",
      icon: "https://russianwarship.rip/images/icons/icon-ship.svg",
    },
    cruise_missiles: {
      title: "Cruise missiles",
      icon: "https://russianwarship.rip/images/icons/icon-rocket.svg",
    },
    uav_systems: {
      title: "Unmanned aerial vehicle systems",
      icon: "https://russianwarship.rip/images/icons/icon-bpla.svg",
    },
    special_military_equip: {
      title: "Special military equipment",
      icon: "https://russianwarship.rip/images/icons/icon-special.svg",
    },
    atgm_srbm_systems: {
      title:
        "Anti-tank guided missile and short-range ballistic missile systems",
      icon: "https://russianwarship.rip/images/icons/icon-trk.svg",
    },
    submarines: {
      title: "Submarines",
      icon: "https://russianwarship.rip/images/icons/icon-submarine.svg",
    },
  },
};

export default function Stats() {
  const stats = useSelector((state) => state.stats);
  console.log("stats", stats);

  return (
    <ScrollView>
      <StatsItem
        stats={stats.stats.personnel_units}
        increase={stats.increase.personnel_units}
        terms={terms.data.personnel_units}
      />
      <StatsItem
        stats={stats.stats.tanks}
        increase={stats.increase.tanks}
        terms={terms.data.tanks}
      />
      <StatsItem
        stats={stats.stats.armoured_fighting_vehicles}
        increase={stats.increase.armoured_fighting_vehicles}
        terms={terms.data.armoured_fighting_vehicles}
      />
      <StatsItem
        stats={stats.stats.artillery_systems}
        increase={stats.increase.artillery_systems}
        terms={terms.data.artillery_systems}
      />
      <StatsItem
        stats={stats.stats.mlrs}
        increase={stats.increase.mlrs}
        terms={terms.data.mlrs}
      />
      <StatsItem
        stats={stats.stats.aa_warfare_systems}
        increase={stats.increase.aa_warfare_systems}
        terms={terms.data.aa_warfare_systems}
      />
      <StatsItem
        stats={stats.stats.planes}
        increase={stats.increase.planes}
        terms={terms.data.planes}
      />
      <StatsItem
        stats={stats.stats.helicopters}
        increase={stats.increase.helicopters}
        terms={terms.data.helicopters}
      />
      <StatsItem
        stats={stats.stats.vehicles_fuel_tanks}
        increase={stats.increase.vehicles_fuel_tanks}
        terms={terms.data.tanks}
      />
      <StatsItem
        stats={stats.stats.warships_cutters}
        increase={stats.increase.warships_cutters}
        terms={terms.data.warships_cutters}
      />
      <StatsItem
        stats={stats.stats.cruise_missiles}
        increase={stats.increase.cruise_missiles}
        terms={terms.data.cruise_missiles}
      />
      <StatsItem
        stats={stats.stats.uav_systems}
        increase={stats.increase.uav_systems}
        terms={terms.data.uav_systems}
      />
      <StatsItem
        stats={stats.stats.special_military_equip}
        increase={stats.increase.special_military_equip}
        terms={terms.data.special_military_equip}
      />
      <StatsItem
        stats={stats.stats.atgm_srbm_systems}
        increase={stats.increase.atgm_srbm_systems}
        terms={terms.data.atgm_srbm_systems}
      />
      <StatsItem
        stats={stats.stats.submarines}
        increase={stats.increase.submarines}
        terms={terms.data.submarines}
      />
    </ScrollView>
  );
}

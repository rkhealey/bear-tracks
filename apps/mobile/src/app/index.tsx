import { PlantCountScreen } from "@/screens/plant-count/plant-count-screen";

// Sample numbers until the API can count plants.
export default function Index() {
  return <PlantCountScreen count={12} target={30} onAddMeal={() => {}} />;
}

import { Slot } from "expo-router";
import { ThemeProvider } from "../../context/ThemeContext";

export default function UserLayout() {
  return (
    <ThemeProvider>
      <Slot />
    </ThemeProvider>
  );
}

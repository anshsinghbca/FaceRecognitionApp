import { Slot } from "expo-router";
import { ThemeProvider } from "../../context/ThemeContext";

export default function AdminLayout() {
  return (
    <ThemeProvider>
      <Slot />
    </ThemeProvider>
  );
}

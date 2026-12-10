import { MotionConfig } from "motion/react";
import LandingPage from "./pages/LandingPage";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LandingPage />
    </MotionConfig>
  );
}

export default App;

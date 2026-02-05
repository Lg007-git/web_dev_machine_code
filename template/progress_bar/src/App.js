import "./styles.css";
import ProgressBar from "./components/ProgressBar";
import Stars from "./components/Stars";

export default function App() {
  return (
    <div>
      <Stars Starcount={10} />
    </div>
  );
}

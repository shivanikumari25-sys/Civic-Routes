
import { LoaderCircle } from "lucide-react";
import "./Loader.css";

function Loader({
  text = "Loading...",
  fullScreen = false,
  size = 40,
}) {
  return (
    <div className={`cr-loader-container ${fullScreen ? "cr-loader-fullscreen" : ""}`}>
      <LoaderCircle
        size={size}
        className="cr-loader-icon"
      />
      {text && <p>{text}</p>}
    </div>
  );
}

export default Loader;

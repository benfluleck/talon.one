import { FC } from "react";
import "./Loader.css";

const Loader: FC = () => (
  <div
    data-testid="loader"
    aria-label="Loading..."
    className="flex items-center justify-center min-h-screen"
    role="status"
  >
    <div className="loader"/>
  </div>
);

export default Loader;

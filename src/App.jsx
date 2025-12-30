import { Analytics } from "@vercel/analytics/react";
import Api from "./components/Api";

const App = () => {
  return (
    <div>
      <Api />
      <Analytics />
    </div>
  );
};

export default App;

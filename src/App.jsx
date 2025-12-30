import Api from "./components/Api";
import { SpeedInsights } from '@vercel/speed-insights/react';

const App = () => {
  return (
    <div>
      <Api />
      <SpeedInsights />
    </div>
  );
};

export default App;

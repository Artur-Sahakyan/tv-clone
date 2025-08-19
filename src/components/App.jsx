import { Router } from "./Router";
import Header from "./Header";

export const App = () => {
  return (
    <div className="flex">
      <Header />
      <Router />
    </div>
  );
};

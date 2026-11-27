import { Outlet } from "react-router-dom";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";

const App = () => {
  return (
    <>
      <Header />
      <main className="pt-35">
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default App;

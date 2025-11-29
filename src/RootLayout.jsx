import { Outlet } from "react-router-dom";
import Header from "./components/Header";
import Banner from "./components/Banner";
import Footer from "./components/Footer";

export default function RootLayout() {
  return (
    <>
      <Header />
      <Banner />
      <main style={{ maxWidth: "1200px", margin: "1.5rem auto", padding: "0 1rem" }}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

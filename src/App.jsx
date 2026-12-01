import { useState } from "react";
import { LoadingScreen } from "./components/LoadingScreen";
import { Navbar } from "./components/Navbar";
import { MobileMenu } from "./components/MobileMenu";
import { Home } from "./components/sections/Home";
import { Projects } from "./components/sections/Projects";
import { About } from "./components/sections/About";
import { Contact } from "./components/sections/Contact";
import { Footer } from "./components/sections/footer";
import "./index.css";
import { Toaster } from "react-hot-toast";

function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {!isLoaded && <LoadingScreen onComplete={() => setIsLoaded(true)} />}

      <div
        className={`min-h-screen transition-opacity duration-700 ${
          isLoaded ? "opacity-100" : "opacity-0"
        } bg-[#070709] text-gray-100 relative overflow-x-hidden`}
      >
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#14131a",
              color: "#fff",
              border: "1px solid rgba(220, 38, 38, 0.4)",
            },
          }}
        />

        <div className="relative z-10 flex flex-col min-h-screen">
          <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
          <MobileMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

          <main className="flex-grow">
            <Home />
            <Projects />
            <About />
            <Contact />
          </main>

          <Footer />
        </div>
      </div>
    </>
  );
}

export default App;

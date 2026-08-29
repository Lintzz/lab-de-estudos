import Header from "./components/Header.js";
import SobreMimSection from "./components/SobreMimSection/index.js";
import ProjetosSection from "./components/ProjetosSection/index.js";
import Footer from "./components/Footer/index.js";
import './App.css'; // Arquivo para estilos gerais do App

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <SobreMimSection />
        <ProjetosSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;

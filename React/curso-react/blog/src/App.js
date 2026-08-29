import Header from "./components/Header";
import Post from "./components/Post";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header />

      <main>
        <h1>oi</h1>
        <Post title="Meu primeiro post" readingTime={1}>
          <p>Introducao</p>
          <p>Desenvolvimento de ideia</p>
          <p>Conclusao</p>
        </Post>

        <Post title="Meu segundo post">
          <p>
            <em>texto em italico</em>
          </p>
        </Post>
      </main>

      <Footer />
    </>
  );
}

export default App;

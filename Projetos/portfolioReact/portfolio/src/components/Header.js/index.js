import "./styles.css"; // Vamos criar este arquivo para o estilo

function Header() {
  return (
    <header className="header">
      <h1>Alexandre Lintz</h1>
      <nav>
        <a href="#pobre">Sobre</a>
        <a href="#projetos">Projetos</a>
        <a href="#pontato">Contato</a>
      </nav>
    </header>
  );
}

export default Header;

import "./styles.css"
import mainImage from "./img_header.jpg"


function Header() {
    return (
        <header>
            <h1>Meu Blog</h1>
            <img src={mainImage} alt="imagem"></img>
        </header>
    );
}

export default Header;
import '../src/App.css';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Botao from './components/Botao.jsx';
import Prato from './components/Prato.jsx';

function App() {
    return (
        <>
            <Header />
            <div>
                <h1>Olá, Mundo React!</h1>
                <p>Editando o App.jsx</p>
            </div>
            <div>
                <h2>testando os novos elementos</h2>
                <Botao />
                <Prato />
            </div>
            <Footer />
        </>
    );
}

export default App;

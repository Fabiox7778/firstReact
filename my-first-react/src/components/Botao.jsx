import '../App.css';
import { useState } from 'react';

function Botao() {
    const [ contador, setContador ] = useState(0)
    return (
        <>
            <p>Valor: { contador }</p>
            <button onClick = { () => setContador(contador + 1) } >+1</button>
            <button onClick = { () => setContador(contador - 1) } >-1</button>
            <button onClick = { () => setContador(contador - contador) } >reset</button>
        </>
    );
}

export default Botao;

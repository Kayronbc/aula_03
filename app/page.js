import Linha from "./tabuleiro/components/Linha";
import Subdivisao from "./tabuleiro/components/subdivisao";

export default function Tabuleiro() {
    return (
        <>
        <h1>Tabuleiro</h1>
        {
            Array.from({ length: 8 }).map((_, i) => (
                <Linha 
                key={i} 
                preta={i % 2 === 1}
                linha={i}
                />
            ))
        }
        </>
    )
}

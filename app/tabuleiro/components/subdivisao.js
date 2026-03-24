import styles from "../styles/Subdivisao.module.css";

export default function Subdivisao(props){
    const { linha, coluna} = props;

    const ehbranca = (linha + coluna) % 2 === 0;
    let peca = null;

    if(ehbranca && linha < 3) {
        peca = <div className={styles.peca}></div>;
    }

    if(ehbranca && linha > 4) {
        peca = <div className={styles.peca2}></div>;
    }

    return (
        <div className={`${styles.subdivisao}
        ${ehbranca ? styles.branca : styles.preta}`}>
            {peca}
        </div>
    )
}
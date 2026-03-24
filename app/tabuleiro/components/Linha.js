import Subdivisao from "./subdivisao";
import styles from "../styles/Linha.module.css";

export default function Linha({preta, linha}) {
    return (
        <div className={styles.linha}>
            {
                Array.from({ length: 8 }).map((_, i) => (
                  <Subdivisao
                     key={i}   
                     preta={i % 2 === 0 ? preta : !preta}
                     linha={linha}
                     coluna={i}
                  />
                ))
            }
        </div>
    )
}
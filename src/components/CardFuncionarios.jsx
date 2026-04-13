import styles from './CardFuncionarios.module.css'

function CardFuncionarios ({ dados }) {
    return (
        <>
        <div className={styles.card}>
            <h2 className={styles.nome}>{dados.nome}</h2>
            <p className={styles.texto}>{dados.cargo}</p>
            <p className={styles.texto}>{dados.dataAdmissao}</p>
            <img className={styles.image} src={dados.foto} />
        </div>
        </>
    )
}

export default CardFuncionarios
function Item({ jogo, onRemover }) {
  return (
    <div className="jogo-item">
      <div>
        <h3>{jogo.titulo}</h3>
        <p>
          <strong>Género:</strong> {jogo.genero} | <strong>Plataforma:</strong> {jogo.plataforma} | <strong>Ano:</strong> {jogo.ano}
        </p>
      </div>
      <button onClick={() => onRemover(jogo.id)}>
        Remover
      </button>
    </div>
  );
}

export default Item;
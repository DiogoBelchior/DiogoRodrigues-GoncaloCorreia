import { useState } from "react";

function Formulario({ onAdicionar }) {
  const [titulo, setTitulo] = useState("");
  const [genero, setGenero] = useState("");
  const [plataforma, setPlataforma] = useState("");
  const [ano, setAno] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!titulo.trim()) return;

    onAdicionar({
      titulo,
      genero,
      plataforma,
      ano: Number(ano),
    });

    setTitulo("");
    setGenero("");
    setPlataforma("");
    setAno("");
  }

  return (
    <form onSubmit={handleSubmit} className="jogo-form">
      <input
        type="text"
        placeholder="Título do jogo"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Género (ex: RPG, Ação)"
        value={genero}
        onChange={(e) => setGenero(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Plataforma (ex: PC, PS5)"
        value={plataforma}
        onChange={(e) => setPlataforma(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Ano (ex: 2024)"
        value={ano}
        onChange={(e) => setAno(e.target.value)}
        required
      />
      <button type="submit">Adicionar Jogo</button>
    </form>
  );
}

export default Formulario;
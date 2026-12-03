import { useEffect, useState } from "react";
import Item from "./components/Item";
import Formulario from "./components/Formulario";

const API_URL = "http://localhost:3000/api/jogos";

function App() {
  const [jogos, setJogos] = useState([]);
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function carregarJogos() {
      try {
        setErro("");
        const resposta = await fetch(API_URL);
        if (!resposta.ok) {
          throw new Error("Não foi possível carregar os jogos.");
        }
        const dados = await resposta.json();
        setJogos(Array.isArray(dados) ? dados : []);
      } catch (err) {
        setErro(err.message || "Erro ao ligar ao servidor.");
      }
    }

    carregarJogos();
  }, []);

  async function adicionarJogo(novoJogo) {
    try {
      setErro("");
      const resposta = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(novoJogo),
      });

      if (!resposta.ok) {
        throw new Error("Não foi possível adicionar o jogo.");
      }

      const jogoCriado = await resposta.json();
      setJogos((prev) => [...prev, jogoCriado]);
    } catch (err) {
      setErro(err.message || "Erro ao adicionar jogo.");
    }
  }

  async function removerJogo(id) {
    try {
      setErro("");
      const resposta = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!resposta.ok) {
        throw new Error("Não foi possível remover o jogo.");
      }

      setJogos((prev) => prev.filter((jogo) => jogo.id !== id));
    } catch (err) {
      setErro(err.message || "Erro ao remover jogo.");
    }
  }

  return (
    <main className="app">
      <h1>Catálogo de Jogos</h1>

      {erro && <p className="erro">{erro}</p>}

      <Formulario onAdicionar={adicionarJogo} />

      <section className="lista-jogos">
        {jogos.length === 0 ? (
          <p>Ainda não existem jogos na lista.</p>
        ) : (
          jogos.map((jogo) => (
            <Item key={jogo.id} jogo={jogo} onRemover={removerJogo} />
          ))
        )}
      </section>
    </main>
  );
}

export default App;
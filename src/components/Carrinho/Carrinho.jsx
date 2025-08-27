import { useState } from "react";
import "./Carrinho.css";

export default function Carrinho() {
  // 🛒 Estado para armazenar a quantidade de itens no carrinho
  const [quantidadeItens, setQuantidadeItens] = useState(0);

  // ➕ Função para adicionar um item ao carrinho
  const adicionarItem = () => {
    setQuantidadeItens(prev => prev + 1);
  };

  // ➖ Função para remover um item do carrinho, validando para não ficar negativo
  const removerItem = () => {
    setQuantidadeItens(prev => (prev > 0 ? prev - 1 : 0));
  };

  return (
    <div className="carrinho-container">
      <span className="ícone"></span>
      <div className="controle">
        <h2>Itens no carrinho: {quantidadeItens}</h2>
        <button onClick={adicionarItem}>Adicionar item</button>
          <button onClick={removerItem} disabled={quantidadeItens === 0}>
          Remover item
       </button>
      </div>
    </div>
  );
}

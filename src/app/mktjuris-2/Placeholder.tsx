// Lugar reservado para uma imagem que ainda vai ser produzida. Mostra o que
// a imagem deve ser (`descricao`) para quem for criar; ao trocar pela foto
// final, use next/image com `sizes` e mantenha a proporção do quadro.
export function Placeholder({
  descricao,
  className = "",
}: {
  descricao: string;
  className?: string;
}) {
  return (
    <div className={`m2-ph ${className}`} role="img" aria-label={`Imagem a produzir: ${descricao}`}>
      <span className="m2-ph__tag">Imagem</span>
      <span className="m2-ph__texto">{descricao}</span>
    </div>
  );
}

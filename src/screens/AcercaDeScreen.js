import Placeholder from "./Placeholder";

export default function AcercaDeScreen() {
  return (
    <Placeholder
      title="Acerca de"
      description="TCG Trade conecta a jugadores de Riftbound, Yu-Gi-Oh!, Magic y Pokémon para vender e intercambiar cartas y encontrar tiendas cerca de ti."
      links={[{ label: "Volver al perfil", to: "Main" }]}
    />
  );
}

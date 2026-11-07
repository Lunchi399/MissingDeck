import Placeholder from "./Placeholder";

export default function AcercaDeScreen() {
  return (
    <Placeholder
      title="Acerca de"
      description="Maqueta: misión de la comunidad TCG, versión y créditos (se completa en sesiones futuras)"
      links={[{ label: "Volver al perfil", to: "Main" }]}
    />
  );
}

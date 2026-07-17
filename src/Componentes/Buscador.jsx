function Buscador({ buscar, setBuscar }) {
  return (
    <div className="buscador">

      <input
        type="text"
        placeholder="🔎 Buscar contacto por nombre..."
        value={buscar}
        onChange={(e) => setBuscar(e.target.value)}
      />

    </div>
  );
}

export default Buscador;
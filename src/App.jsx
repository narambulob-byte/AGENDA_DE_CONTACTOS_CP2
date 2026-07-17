import { useState } from "react";
import "./App.css";

import FormularioContacto from "./Componentes/FormularioContactos";
import ListaContactos from "./Componentes/ListaContactos";
import Buscador from "./Componentes/Buscador";

function App() {

  const [contactos, setContactos] = useState([]);
  const [buscar, setBuscar] = useState("");
  const [contactoEditando, setContactoEditando] = useState(null);

  const agregarContacto = (nuevoContacto) => {
    setContactos([...contactos, nuevoContacto]);
  };

  const editarContacto = (contacto) => {
    setContactoEditando(contacto);
  };

  const limpiarEdicion = () => {
    setContactoEditando(null);
  };

  const actualizarContacto = (contactoActualizado) => {

    const nuevosContactos = contactos.map((contacto) =>
      contacto.id === contactoActualizado.id
        ? contactoActualizado
        : contacto
    );

    setContactos(nuevosContactos);
  };

  const eliminarContacto = (id) => {

    const contactosActualizados = contactos.filter(
      (contacto) => contacto.id !== id
    );

    setContactos(contactosActualizados);
  };

  const contactosFiltrados = contactos.filter((contacto) =>
    contacto.nombre.toLowerCase().includes(buscar.toLowerCase())
  );

  return (

    <div className="container">

      <h1 className="titulo">
        Agenda de Contactos 📒
      </h1>

      <Buscador 
        buscar={buscar}
        setBuscar={setBuscar}
      />

      <FormularioContacto
        agregarContacto={agregarContacto}
        contactoEditando={contactoEditando}
        actualizarContacto={actualizarContacto}
        limpiarEdicion={limpiarEdicion}
      />


      <div className="lista-container">

        <ListaContactos
          contactos={contactosFiltrados}
          editarContacto={editarContacto}
          eliminarContacto={eliminarContacto}
        />

      </div>

    </div>

  );
}


export default App;
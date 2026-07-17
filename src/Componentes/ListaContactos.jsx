import Contacto from "./Contacto";


function ListaContactos({ contactos, editarContacto, eliminarContacto }) {

  return (
    <div>

      <h2>Lista de Contactos</h2>

      {contactos.map((contacto) => (
        <Contacto
        key={contacto.id}
        contacto={contacto}
        editarContacto={editarContacto}
        eliminarContacto={eliminarContacto}
        />
      ))}

    </div>
  );
}

export default ListaContactos;
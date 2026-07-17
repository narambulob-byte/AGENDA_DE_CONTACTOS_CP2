function Contacto({ contacto, editarContacto, eliminarContacto }) {

  return (
    <div className="contacto">

      <h3>{contacto.nombre}</h3>

      <p>
        <strong>Correo:</strong> {contacto.correo}
      </p>

      <p>
        <strong>Teléfono:</strong> {contacto.telefono}
      </p>


      <div className="acciones">

        <button 
          className="boton-editar"
          onClick={() => editarContacto(contacto)}
        >
        Editar
        </button>

        <button 
          className="boton-eliminar"
          onClick={() => eliminarContacto(contacto.id)}
        >
          Eliminar
        </button>

      </div>

    </div>
  );
}

export default Contacto;

import { useState, useEffect } from "react";

function FormularioContacto({agregarContacto, contactoEditando, actualizarContacto, limpiarEdicion}) {

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (contactoEditando) {
      setNombre(contactoEditando.nombre);
      setCorreo(contactoEditando.correo);
      setTelefono(contactoEditando.telefono);
    }
  }, [contactoEditando]);

  const guardarContacto = (e) =>{
    e.preventDefault();

    if(nombre.trim()=== "" || correo.trim() === "" || telefono.trim() === ""){
        setError("Todos los campos son obligatorios");
        return;
    }

    const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formatoCorreo.test(correo)) {
        setError("Ingrese un correo valido");
        return;
    }

    if(!/^\d+$/.test(telefono)){
        setError("El teléfono debe contener solo números");
        return;
    }

    const nuevoContacto = {
        id: contactoEditando ? contactoEditando.id : Date.now(),
        nombre,
        correo,
        telefono,
    };

    if (contactoEditando) {
      actualizarContacto(nuevoContacto);
    }else{
       agregarContacto(nuevoContacto);
    }

    setError("");
    
    setNombre("");
    setCorreo("");
    setTelefono("");

    limpiarEdicion();
  };

  return (
    <form className="formulario" onSubmit={guardarContacto}>
      <h2>{contactoEditando ? "Editar Contacto ✏️" : "Nuevo Contacto 📒"}</h2>

      {error && <p className="mensaje-error">{error}</p>}

      <input
        type="text"
        placeholder="Nombre completo"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <input
        type="text"
        placeholder="Correo electrónico"
        value={correo}
        onChange={(e) => setCorreo(e.target.value)}
      />

      <input
        type="text"
        placeholder="Número telefónico"
        value={telefono}
        onChange={(e) => setTelefono(e.target.value)}
      />

      <button className="boton-guardar" type="submit">
        {contactoEditando ? "Actualizar" : "Guardar"}
      </button>
    </form>
  );
}

export default FormularioContacto;
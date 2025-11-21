import React, { useState, useEffect } from "react";

const App = () => {
  const [preview, setPreview] = useState("");
  const [archivo, setArchivo] = useState(null);
  const [imagenesGuardadas, setImagenesGuardadas] = useState([]);

  const handleImagen = (e) => {
    const file = e.target.files[0];
    if (file) {
      setArchivo(file);
      const url = URL.createObjectURL(file);
      setPreview(url);
    }
  };

  const subirImagen = () => {
    if (!archivo) {
      alert("Seleccioná una imagen primero");
      return;
    }

    const formData = new FormData();
    formData.append("foto", archivo);

    fetch("http://localhost:5000/subir", {
      method: "POST",
      body: formData,
    })
      .then((res) => res.json())
      .then(() => {
        alert("Imagen subida correctamente");
        setArchivo(null);
        setPreview("");
        cargarImagenes();
      })
      .catch((err) => console.error("Error al subir:", err));
  };

  const cargarImagenes = () => {
    fetch("http://localhost:5000/imagenes-json")
      .then((res) => res.json())
      .then((data) => setImagenesGuardadas(data))
      .catch((err) => console.error("Error al obtener imágenes:", err));
  };

  const eliminarImagen = (nombre) => {
    fetch(`http://localhost:5000/imagenes/${nombre}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then(() => {
        alert("Imagen eliminada");
        cargarImagenes();
      })
      .catch((err) => console.error("Error al eliminar imagen:", err));
  };

  useEffect(() => {
    cargarImagenes();
  }, []);

 return (
  <div style={{ textAlign: "center" }}>
    <h2>Seleccioná una imagen</h2>
    <input type="file" accept="image/*" onChange={handleImagen} />
    {preview && (
      <div>
        <h4>Vista previa:</h4>
        <img
          src={preview}
          alt="Vista previa"
          style={{ maxWidth: "100%", marginTop: 10 }}
        />
        <br />
        <button onClick={subirImagen} style={{ marginTop: 10 }}>
          Subir imagen
        </button>
      </div>
    )}

    <hr />
    {imagenesGuardadas.map((ruta, i) => (
      <div key={i}>
        <img
          src={`http://localhost:5000${ruta}`}
          alt={`Imagen ${i}`}
          style={{ maxWidth: "200px", display: "block", marginBottom: 5 }}
        />
        <button
          onClick={() => eliminarImagen(ruta)}
          style={{
            backgroundColor: "red",
            color: "white",
            border: "none",
            padding: "5px 10px",
            borderRadius: 4,
            cursor: "pointer",
          }}
        >
          Eliminar
        </button>
      </div>
    ))}
  </div>
);
};
export default App;

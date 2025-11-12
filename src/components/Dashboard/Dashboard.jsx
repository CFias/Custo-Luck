import React, { useState } from "react";

export default function ProductForm() {
  const [product, setProduct] = useState({
    nome: "",
    custo: "",
    fornecedor: "",
    validade: "",
    imagem: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
  };

  const handleFileChange = (e) => {
    setProduct({ ...product, imagem: e.target.files[0] });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(product);
    // Aqui depois salvaremos no Firebase
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem", maxWidth: 400 }}>
      <input type="text" name="nome" placeholder="Nome do produto" onChange={handleChange} required />
      <input type="number" name="custo" placeholder="Custo" onChange={handleChange} required />
      <input type="text" name="fornecedor" placeholder="Fornecedor" onChange={handleChange} required />
      <input type="date" name="validade" onChange={handleChange} required />
      <input type="file" onChange={handleFileChange} />
      <button type="submit">Salvar</button>
    </form>
  );
}

// src/hooks/useProductos.js
import { useState, useEffect, useCallback } from "react";
import { getProductos } from "../services/productosService.js";

export function useProductos(filtros) {
  const [productos,  setProductos]  = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [error,      setError]      = useState(null);

  const fetchProductos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getProductos(filtros);
      setProductos(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(filtros)]);      // eslint-disable-line                 
  // se re-ejecuta cada vez que filtros cambia

  useEffect(() => {
    const debounce = setTimeout(fetchProductos, 300); // evita llamadas en cada tecla
    return () => clearTimeout(debounce);
  }, [fetchProductos]);

  return { productos, loading, error, refetch: fetchProductos };
}
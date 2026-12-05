import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as api from "../services/cartas";

export const cargarCartas = createAsyncThunk("cartas/cargar", () => api.getCartas());
export const publicarCarta = createAsyncThunk("cartas/publicar", (datos) => api.crearCarta(datos));
export const cambiarEstadoCarta = createAsyncThunk("cartas/cambiarEstado", async ({ id, estado }) => {
  await api.actualizarEstado(id, estado);
  return { id, estado };
});
export const eliminarCarta = createAsyncThunk("cartas/eliminar", async ({ id, fotoRuta }) => {
  await api.eliminarCarta(id, fotoRuta);
  return id;
});

const initialState = { items: [], estado: "idle", error: null }; // estado: idle | cargando | ok | error

const cartasSlice = createSlice({
  name: "cartas",
  initialState,
  reducers: {
    reiniciarCartas: () => initialState,
    // Hidratación desde la caché local; no pisa datos frescos del servidor
    reemplazarTodos(state, action) {
      if (state.estado !== "ok") state.items = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(cargarCartas.pending, (s) => { s.estado = "cargando"; s.error = null; })
      .addCase(cargarCartas.fulfilled, (s, a) => { s.estado = "ok"; s.items = a.payload; })
      .addCase(cargarCartas.rejected, (s, a) => { s.estado = "error"; s.error = a.error.message ?? "Error"; })
      .addCase(publicarCarta.fulfilled, (s, a) => { s.items.unshift(a.payload); })
      .addCase(cambiarEstadoCarta.fulfilled, (s, a) => {
        const c = s.items.find((x) => x.id === a.payload.id);
        if (c) c.estado = a.payload.estado;
      })
      .addCase(eliminarCarta.fulfilled, (s, a) => { s.items = s.items.filter((x) => x.id !== a.payload); });
  },
});

export const { reiniciarCartas, reemplazarTodos } = cartasSlice.actions;

export const selectCartas = (state) => state.cartas.items;
export const selectEstadoCartas = (state) => state.cartas.estado;
export const selectCartaPorId = (id) => (state) => state.cartas.items.find((c) => c.id === id);
export const selectDisponibles = (state) => state.cartas.items.filter((c) => c.estado === "disponible").length;

export default cartasSlice.reducer;

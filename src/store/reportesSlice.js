import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  items: [
    { id: "r1", titulo: "Charizard VMAX (Pokémon TCG)", descripcion: "Near Mint · Busco Umbreon VMAX", tcg: "pokemon", precio: null, ubicacion: "Miraflores", aceptaIntercambio: true, estado: "pendiente", creadoEn: "2026-10-20T14:00:00.000Z" },
    { id: "r2", titulo: "Sol Ring (Magic: The Gathering)", descripcion: "Lightly played", tcg: "magic", precio: 45, ubicacion: "San Isidro", aceptaIntercambio: false, estado: "en_proceso", creadoEn: "2026-10-21T09:30:00.000Z" },
    { id: "r3", titulo: "Blue-Eyes White Dragon (Yu-Gi-Oh!)", descripcion: "1ª edición", tcg: "yugioh", precio: 120, ubicacion: "Surco", aceptaIntercambio: false, estado: "resuelto", creadoEn: "2026-10-22T16:15:00.000Z" },
  ],
};

const reportesSlice = createSlice({
  name: "reportes",
  initialState,
  reducers: {
    agregarReporte: {
      reducer(state, action) {
        state.items.unshift(action.payload);
      },
      prepare({ titulo, descripcion, tcg, precio = null, ubicacion, aceptaIntercambio = false }) {
        return {
          payload: {
            id: nanoid(),
            titulo,
            descripcion,
            tcg,
            precio,
            ubicacion,
            aceptaIntercambio,
            estado: "pendiente",
            creadoEn: new Date().toISOString(),
          },
        };
      },
    },
    cambiarEstado(state, action) {
      const reporte = state.items.find((r) => r.id === action.payload.id);
      if (reporte) reporte.estado = action.payload.estado;
    },
    eliminarReporte(state, action) {
      state.items = state.items.filter((r) => r.id !== action.payload);
    },
    reemplazarTodos(state, action) {
      state.items = action.payload;
    },
  },
});

export const { agregarReporte, cambiarEstado, eliminarReporte, reemplazarTodos } = reportesSlice.actions;

// Selectores
export const selectReportes = (state) => state.reportes.items;
export const selectReportePorId = (id) => (state) => state.reportes.items.find((r) => r.id === id);
export const selectPendientes = (state) => state.reportes.items.filter((r) => r.estado === "pendiente").length;
export const selectTotal = (state) => state.reportes.items.length;

export default reportesSlice.reducer;

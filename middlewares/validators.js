import { validationResult } from "express-validator";
import Tarea from "../models/tarea.js";

export const handleValidationErrors = (req, res, next) => {
  //voy a preguntar si NO hay errores

  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      ok: false,
      errors: errors.mapped(),
    });
  }
  next();
};

export const validarTareaPorId = async (id) => {
  const tarea = await Tarea.findById(id);

  if (!tarea) {
    throw new Error("Tarea no encontrada");
  }
};

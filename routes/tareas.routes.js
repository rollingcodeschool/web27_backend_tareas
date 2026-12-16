import { Router } from "express";
import { check } from "express-validator";
import {
  handleValidationErrors,
  validarTareaPorId,
} from "../middlewares/validators.js";

import {
  deleteTarea,
  getTareas,
  postTarea,
  putTarea,
} from "../controllers/tareas.controller.js";

const router = Router();

//localhost:3000/api/tarea/
router.get("/", getTareas);

router.post(
  "/",
  [
    check("title")
      .notEmpty()
      .withMessage("El título de la tarea no puede estar vacío"),
    check("description")
      .notEmpty()
      .withMessage("La descripción no puede estar vacía"),
    handleValidationErrors,
  ],
  postTarea,
);

router.put(
  "/:id",
  [
    check("id").isMongoId().withMessage("No es un id válido"),
    check("id").custom(validarTareaPorId),
    handleValidationErrors,
  ],
  putTarea,
);

router.delete(
  "/:id",
  [
    check("id").isMongoId().withMessage("No es un id válido"),
    check("id").custom(validarTareaPorId),
    handleValidationErrors,
  ],
  deleteTarea,
);

export default router;

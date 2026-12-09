import { Schema, model } from "mongoose";

const TareaSchema = new Schema(
  {
    title: {
      type: String,
      require: [true, "El título es necesario"],
    },

    description: {
      type: String,
      require: [true, "La descripción es necesaria"],
    },

    done: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

export default model("Tarea", TareaSchema);

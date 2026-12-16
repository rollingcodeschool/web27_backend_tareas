import Tarea from "../models/tarea.js";

const getTareas = async (req, res) => {
  try {
    const tareas = await Tarea.find();
    const total = await Tarea.countDocuments();
    return res.status(200).json({
      ok: true,
      total,
      tareas,
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      message: error.message,
    });
  }
};

const postTarea = async (req, res) => {
  try {
    //request (lo que envia el cliente), response (lo que responde el servidor)
    const { title, description } = req.body;

    const nuevaTarea = new Tarea({ title, description });
    await nuevaTarea.save(); //guarda en base de datos

    return res.status(201).json({
      ok: true,
      message: "Tarea agregada con éxito!",
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      message: error.message,
    });
  }

  //----------------------------------------
};

const putTarea = async (req, res) => {
  //request (lo que envia el cliente), response (lo que responde el servidor)
  // res.send("PUT method");
  try {
    const { id } = req.params;
    const { title, description, done } = req.body;

    //validar si el id existe en la base de datos

    //actualizar los datos
    const tareaActualizada = await Tarea.findByIdAndUpdate(
      id,
      {
        title,
        description,
        done,
      },
      { returnDocument: "after" },
    );

    return res.status(200).json({
      ok: true,
      message: "Tarea actualizada!",
      tareaActualizada,
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      message: error.message,
    });
  }
};

const deleteTarea = async (req, res) => {
  //request (lo que envia el cliente), response (lo que responde el servidor)
  // res.send("DELETE method");
  // console.log(req.params.id);
  try {
    const { id } = req.params;

    //borrar la tarea
    const tareaBorrada = await Tarea.findByIdAndDelete(id);

    return res.status(200).json({
      ok: true,
      message: `Se borró la tarea: ${tareaBorrada.title}`,
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      message: error.message,
    });
  }
};

export { getTareas, postTarea, putTarea, deleteTarea };

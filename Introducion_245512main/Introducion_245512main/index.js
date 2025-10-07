import { Sequelize, DataTypes } from "sequelize";

import autorModel from "./models/autor.js";
import editorialModel from "./models/editorial.js";
import libroModel from "./models/libro.js";

const sequelize = new Sequelize("biblioteca", "root", "root", {
  host: "localhost", 
  dialect: "mysql",
});

const Autor = autorModel(sequelize, DataTypes);
const Editorial = editorialModel(sequelize, DataTypes);
const Libro = libroModel(sequelize, DataTypes);

Autor.associate({ Libro });
Editorial.associate({ Libro });
Libro.associate({ Autor, Editorial });

async function main() {
  await sequelize.sync({ force: true });

  const autor = await Autor.create({
    nombre: "prueba",
    nacionalidad: "mexicana",
  });
  const autor2 = await Autor.create({
    nombre: "prueba2",
    nacionalidad: "mexicana",
  });
  const autor3 = await Autor.create({
    nombre: "prueba3",
    nacionalidad: "mexicana",
  });

  const editorial = await Editorial.create({
    nombre: "editorial prueba",
    pais: "mexico",
  });

  const libro = await Libro.create({
    titulo: "titulo",
    anioPublicacion: "2025",
    autorId: autor.id,
    editorialId: editorial.id,
  });

  console.log("libro creado: ", libro.toJSON());

  const libros = await Libro.findAll({ include: ["autor", "editorial"] });
  console.log("Listado de libros: ", JSON.stringify(libros, null, 2));

  await Libro.update(
    { titulo: "Nuevo título actualizado" },
    { where: { id: libro.id } }
  );

  const libroActualizado = await Libro.findByPk(libro.id);
  console.log("Libro actualizado: ", libroActualizado.toJSON());

  await Libro.destroy({ where: { id: libro.id } });
  console.log("Libro eliminado");
}

main().catch(console.error);

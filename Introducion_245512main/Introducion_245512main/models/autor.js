export default (sequelize, DataTypes) => {
  const autor = sequelize.define("Autor", {
    nombre: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    nacionalidad: DataTypes.STRING,
  });

  autor.associate = (models) => {
    autor.hasMany(models.Libro,{
        foreignKey: "autorId",
        as: "libros"
    })
  };

  return autor;
}

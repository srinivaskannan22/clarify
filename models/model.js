import { Sequelize, DataTypes } from 'sequelize';

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './user.db', // Path to the SQLite file
});
const User = sequelize.define('User', {
  name: DataTypes.STRING,
  email: DataTypes.STRING,
});
await sequelize.sync({ force: true }); 
export default User;
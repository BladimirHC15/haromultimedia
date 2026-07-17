import { Sequelize } from 'sequelize';

const conx = new Sequelize('haromedia', 'root', '', {
    host: 'localhost',
    dialect: 'mysql'
});

export default conx;
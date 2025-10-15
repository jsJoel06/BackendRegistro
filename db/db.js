const { Pool } = require('pg');

const pool = new Pool({
    user: 'root', 
    host: 'dpg-d3o0v32li9vc73cij8ag-a',
    password: 'oo2NNsC3vxKcfjZ2PPveOv71iA9E9dxQ',
    database: 'persona_db_irjf',
    port: 5432, 
});

async function coneccionDB() {
    try {
        // Probar conexión
        await pool.query('SELECT NOW()');
        console.log('BD conectada correctamente...');

       
        await pool.query(`
            CREATE TABLE IF NOT EXISTS persona (
                id SERIAL PRIMARY KEY,
                nombre VARCHAR(100) NOT NULL,
                correo VARCHAR(100),
                edad INT,
                fecha_registro DATE
            );
        `);
        console.log('Tabla persona verificada/creada correctamente!');

        return pool; 
    } catch (err) {
        console.error('Error al conectar o crear la tabla en Postgres: ', err);
        throw err;
    }
}

module.exports = { coneccionDB };

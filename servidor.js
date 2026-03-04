const net = require('net');
const PUERTO = 5001;

let muestras = [];

console.log('=== SERVIDOR CENTRAL ALVERNIA ===\n');

const server = net.createServer((socket) => {
    console.log('Cliente conectado');

    socket.on('data', (data) => {
        const mensaje = JSON.parse(data.toString());
        
        if (mensaje.tipo === 'guardar') {
            muestras.push({
                laboratorio: mensaje.laboratorio,
                parametro: mensaje.parametro,
                valor: mensaje.valor,
                unidad: mensaje.unidad,
                hora: new Date().toLocaleTimeString()
            });
            socket.write('OK: Muestra guardada');
            console.log(`📊 ${mensaje.laboratorio} - ${mensaje.parametro}: ${mensaje.valor} ${mensaje.unidad}`);
        }
        
        if (mensaje.tipo === 'consultar') {
            socket.write(JSON.stringify(muestras));
        }
    });
});

server.listen(PUERTO, '127.0.0.1', () => {
    console.log('Servidor listo en puerto 5000\n');
});
const net = require('net');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log('=== LABORATORIO BIOLOGÍA ===');
console.log('Parámetros que maneja: Coliformes, Escherichia coli, Hongos\n');

const client = net.createConnection({ host: '127.0.0.1', port: 5000 }, () => {
    console.log('Conectado al servidor\n');
    menu();
});

function menu() {
    console.log('\n--- MENÚ BIOLOGÍA ---');
    console.log('1. Guardar Coliformes totales');
    console.log('2. Guardar Escherichia coli');
    console.log('3. Guardar Hongos');
    console.log('4. Ver todos los resultados');
    console.log('5. Salir');
    rl.question('\nOpción: ', (opcion) => {
        if (opcion === '1') {
            rl.question('Valor de Coliformes (UFC/100mL): ', (valor) => {
                client.write(JSON.stringify({
                    tipo: 'guardar',
                    laboratorio: 'Biología',
                    parametro: 'Coliformes',
                    valor: valor,
                    unidad: 'UFC/100mL'
                }));
                setTimeout(menu, 1000);
            });
        }
        else if (opcion === '2') {
            rl.question('Valor de E. coli (UFC/100mL): ', (valor) => {
                client.write(JSON.stringify({
                    tipo: 'guardar',
                    laboratorio: 'Biología',
                    parametro: 'E. coli',
                    valor: valor,
                    unidad: 'UFC/100mL'
                }));
                setTimeout(menu, 1000);
            });
        }
        else if (opcion === '3') {
            rl.question('Valor de Hongos (UFC/mL): ', (valor) => {
                client.write(JSON.stringify({
                    tipo: 'guardar',
                    laboratorio: 'Biología',
                    parametro: 'Hongos',
                    valor: valor,
                    unidad: 'UFC/mL'
                }));
                setTimeout(menu, 1000);
            });
        }
        else if (opcion === '4') {
            client.write(JSON.stringify({ tipo: 'consultar' }));
            setTimeout(menu, 2000);
        }
        else {
            process.exit();
        }
    });
}

client.on('data', (data) => {
    try {
        const resultados = JSON.parse(data.toString());
        console.log('\n📋 RESULTADOS ALMACENADOS:');
        if (resultados.length === 0) {
            console.log('   No hay resultados aún');
        } else {
            resultados.forEach((r, i) => {
                console.log(`   ${i+1}. ${r.hora} - ${r.laboratorio} - ${r.parametro}: ${r.valor} ${r.unidad}`);
            });
        }
        console.log('');
    } catch (error) {
        console.log('\n📨', data.toString());
    }
});
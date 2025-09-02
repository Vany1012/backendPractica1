//Instanciamos el módulo http
var http = require('http');

//Importamos e instanciamos el módulo url
var url = require('url');


//Creamos la función para iniciar el servidor y escuchar peticiones en el puerto 8080
function serverStart(route, handler){
    function onRequest(request, response){
        var pathName = url.parse(request.url).pathname;
        console.log(`solicitud para ${pathName} recibida...`);

        route(handler, pathName);

        console.log(' Solicitud recibida... ');
        response.writeHead(200, {'content-Type':'text/html'});
        response.write('<h1> bienvenido al servidor (: </h1>');
        response.end();
    };
    http.createServer(onRequest).listen(8080);
    console.log('Servidor Iniciado...');
}
// Exportamos el módulo para hacerlo disponible a otros módulos de nuestro servidor
exports.serverStart = serverStart;  
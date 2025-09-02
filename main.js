// Importamos e instanciamos los módulos que hemos creado
var server = require('./server');
var router = require('./router');
var requestHandlers = require('./handlers');

//Creamos el JSON que contendra las repuestas de cada path
var handle = {};
handle['/']         = requestHandlers.home;
handle['/iniciarPeticion']    = requestHandlers.iniciarPeticion;
handle['/cargar']   = requestHandlers.cargar;
handle['/guardar']     = requestHandlers.guardar;
handle['/borrar']   = requestHandlers.borrar;
handle['/favoritos']     = requestHandlers.favoritos;
handle['/editar']     = requestHandlers.editar;

//Llamamos al método que inicializa el servidor
server.serverStart(router.route, handle);
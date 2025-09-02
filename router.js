// Creamos la función que obtiene la ruta
function route(handler, pathName){
    console.log(`Enrutar solicitud para ${pathName}`);
    console.log(`Respuesta para ${handler}`);
}

// Exportamos el módulo para hacerlo disponible a otros módulos de nuestro servidor
exports.route = route;
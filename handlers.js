// creamos las indicaciones que se seguiran según cada Path
function home(){
    console.log('Handler para home en petición...');
}

function iniciarPeticion(){
    console.log('Handler para iniciar en petición...');
}

function cargar(){
    console.log('Handler para cargar en petición...')
}


function guardar(){
    console.log('Handler para guardar en petición...')
}

function borrar(){
    console.log('Handler para borrar en petición...');
}

function favoritos(){
    console.log('Handler para favoritos en petición...')
}


function editar(){
    console.log('Handler para editar en petición...')
}

exports.home = home;
exports.iniciarPeticion = iniciarPeticion;
exports.cargar = cargar;
exports.guardar = guardar;
exports.borrar = borrar;
exports.favoritos = favoritos;
exports.editar = editar;
//Josmara Alexa Quintana Benitez
//Primero creamos la función
function decodeFilename(archivo){
  //Primero, como los archivos están separados por puntos lo que podemos hacer 
  //es emplear el uso del split para obtener las partes que nos interesan, al split
  //se le pueden poner una o más condiciones ocmo las regex para así poder separar
  //los puntos y los guiones bajos
  const decodificar  = archivo.split(/[._]/);
  console.log(decodificar);
  //Ya teniendo todo separado, usamos el slice para quedarnos solo con el 
  //titulo y el tipo 
  const partes = decodificar.slice(1,3);
  console.log(partes)

  //Ya para terminar nada más unimos todo en uno solo, aqui podemos usar varias opciones
  //tipo un for para unir con los indices, pero vamos a usar join, que es una función que 
  //nos permite unir dos partes de un arreglo con un caracter 
  const resultado = partes.join(".");
  console.log(resultado);
}

decodeFilename('2023122512345678_gameAssets.png.tmp')
// ➞ "gameAssets.png"

decodeFilename('42_user-data.json.backup')
// ➞ "user-data.json"

decodeFilename('987654321_level-1-config.csv.old')
// ➞ "level-1-config.csv"

const fs = require("fs") // file system

try {
    const dados = fs.readFileSync("dados.json", "utf8");
    const json = JSON.parse(dados);
    
    console.log(json)
} catch (error) {
    console.log("Erro: ", error.message)
}
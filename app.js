const express = require("express");
const { conectarDB } = require("./config");
const app = express();

//Conetamos con la base de datos con Mongo.
conectarDB();

app.use(express.json());


/** 
 * router.get("/", (req, res) => {
    res.send("Hola pelaos, soy un metodo get")
})

app.use(router);
*/

app.post("/", (req, res) => {
    const body = req.body;
    res.send(body)
})


app.get("/", (req, res) => {
    res.send("<h1> My nueva APP en Node JS</h1>");
})


app.listen(5000, () => {
    console.log("Servidor Iniciado en el puerto 5000");
})
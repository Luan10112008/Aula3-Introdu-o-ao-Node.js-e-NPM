const http = require('http');//importa o módulo nativo "http"
const colors = require('colors');//importa o módulo colors
const fs = require('fs');//importa módulo File System para ler arquivos
const path = require('path');//importa módulo para "caminho" e (rotas se for express)

//simular dados de um banco de dados
const bolos = [
  { id: 1, nome: "Bolo de Chocolate Belga", preco: 89.90 },
  { id: 2, nome: "Bolo Red Velvet", preco: 99.90 },
  { id: 3, nome: "Bolo de Morango com Chantilly", preco: 85.50 },
  { id: 4, nome: "Bolo de Cenoura com Cobertura", preco: 69.90, peso: "1kg", estoque: 15 },
  { id: 5, nome: "Cheesecake de Frutas Vermelhas", preco: 110.00, peso: "1.2kg", estoque: 6 },
  { id: 6, nome: "Bolo Prestígio Gourmet", preco: 95.00, peso: "1kg", estoque: 20 }
];


const server = http.createServer((req, res) =>{

        //log para ver qual URL está sendo acessada no terminal
        console.log(`Requisição recebida: ${req.url}`.green);


       // roteamento simple (caminho da URL)
    if (req.url === '/'){
        //lê o arquio 'index.html' que estána pasta "public"
        const filePath = path.join(__dirname, 'public' , 'index.html');

        fs.readFile(filePath, (err, content) => {
            if (err) {
                res.writeHead(500);
                res.end('Erro do servidor');
            }else {
                res.writeHead(200, {'Content-Type': 'text/ html; charset=utf-8'});
                res.end(content);
            }
        });
    } 

   
    else if (req.url === '/api/bolos'){
        res.writeHead(200, {'Content-Type': 'application/json; charset=utf-8'});
        res.end(JSON.stringify(bolos));
    }

     else {
        const file404 = path.join(__dirname, 'public', '404.html');

        fs.readFile(file404, 'utf8', (err, content) => {
            if (err) {
                console.log(`Erro ao ler 404.html: ${err}`.red);
                res.writeHead(404, {'Content-Type': 'text/plain; charset=utf-8'});
                res.end(`Erro! O servidor tentou ler o arquivo aqui: ${file404} e não conseguiu.`);
            } else {
                console.log('Arquivo 404.html carregado com sucesso!'.green);
                res.writeHead(404, {'Content-Type': 'text/html; charset=utf-8'});
                res.end(content);
            }
        });
    }
});
    

//configurar a porta do servidor
const PORT = 3000;

//iniciar o servidor usar o listem para ouvir a porta
server.listen(PORT, () => {
    console.log(`Servidor Rodando http://localhost:${PORT}`.green.bold);
});
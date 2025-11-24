let menu = document.querySelector ('#menu-bar');
let navbar = document.querySelector ('.navbar');

menu.onclick = () =>{


}

function menubar() {
    menu.classList.toggle( 'fa-times');
    navbar.classList.toggle( 'active');
}

window.onscroll = () =>{

    menu.classList.remove( 'fa-times');
    navbar.classList.remove( 'active');

    if(window.scrollY > 60){
        document.querySelector('#scroll-top').classList.add('active');
    }else{
        document.querySelector('#scroll-top').classList.add('active');
    }
}


const http = require("http");
const fs = require("fs");
const path = require("path");


const server = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/html");
  
    if (req.url === "/") {
      fs.readFile("./project1.html", "utf8", (err, data) => {
        if (err) {
          console.log(err.message);
          return;
        }
  
        res.end(data);
      });
    }else if(req.url === "/project1"){
        fs.readFile("./project1.html", "utf8", (err, data) => {
            if (err) {
              console.log(err.message);
              return;
            }
      
            res.end(data);
          });
      }else{}
    })



    server.listen(5000, () => {
        console.log("listening on port 5000");
      });
      
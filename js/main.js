//notas y promedios con HTML5
let html1= document.getElementById("HTML1")
let html2= document.getElementById("HTML2")
let html3= document.getElementById("HTML3")
let htmlPromedio= document.getElementById("HTMLPromedio")

let nota1HTML= +prompt("Ingrese la nota 1 de HTML")
let nota2HTML= +prompt("Ingrese la nota 2 de HTML")
let nota3HTM= +prompt("Ingrese la nota 3 de HTML")

html1.innerHTML= nota1HTML
html2.innerHTML= nota2HTML
html3.innerHTML= nota3HTML

//notas y promedio con css

htmlPromedio.innerHTML= ((nota1HTML+nota2HTML+nota3HTM) / 3).toFixed(1)

let css1= document.getElementById("CSS1")
let css2= document.getElementById("CSS2")
let css3= document.getElementById("CSS3")
let cssPromedio= document.getElementById("CSSPromedio")

let nota1CSS= +prompt("Ingrese la nota 1 de CSS")
let nota2CSS= +prompt("Ingrese la nota 2 de CSS")
let nota3CSS= +prompt("Ingrese la nota 3 de CSS")

css1.innerHTML=nota1CSS
css2.innerHTML=nota2CSS
css3.innerHTML=nota3CSS

CSSPromedio.innerHTML= ((nota1CSS+nota2CSS+nota3CSS) / 3).toFixed(1)

//notas y promedio con Js

let JS1= document.getElementById("JS1")
let JS2= document.getElementById("JS2")
let JS3= document.getElementById("JS3")
let JSPromedio= document.getElementById("JSPromedio")

let nota1JS= +prompt ("Ingrese la nota 1 de JS")
let nota2JS= +prompt ("Ingrese la nota 2 de JS")
let nota3JS= +prompt ("Ingrese la nota 3 de JS")

JS1.innerHTML=nota1JS
JS2.innerHTML=nota2JS
JS3.innerHTML=nota3JS

JSPromedio.innerHTML= ((nota1JS+nota2JS+nota3JS) / 3 ).toFixed (1)
















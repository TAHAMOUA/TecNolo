/*Variables tableau */ 


// let panier = ["pomme", "banane", "kiwi"];
// console.log(panier[0]);

// console.log(panier[panier.length-1]);
// console.log(panier.at(-1))
// panier[1]="oronge";
// console.log(panier[1])
// panier.push("fraise")
// console.log(panier)
// panier.unshift("mangue")
// console.log(panier)
// panier.pop();
// console.log(panier)
// console.log(panier.length)
// console.log(panier.includes("kiwi"))
// console.log(panier.indexOf("pomme"))
// let panier1 = panier.slice(0, 2)
// console.log(panier1)

// let notes = [9, 12, 5, 17, 10]
// let i =0
// while(i<notes.length){
//     if (notes[i]>10){
//         console.log(notes[i])
        
//     }else{
//         console.log("not biger then 10")
//     }
//     i++
// }
// let ages = [16, 21, 15, 18, 30];
// let i = 0;
// while (i<ages.length){
//     if(ages[i]>=18){
//         console.log(ages[i],"you are adult")
//     }else{
//         console.log(ages[i],("rak ba9i 9asiir"))
//     }
// i++
// }
// let produits = ["pomme", "banane", "poire", "abricot"]
// let im=0 
// let v="p"
// while(im<produits.length){
//     if(produits[im].length==v){
//         console.log(produits[im],"mzyan")
//     }
//     im++
// }
//N 1 boucles simles
// let n=7;
// for (let i=1;i<=10;i++){
//     console.log(n,"*",i,"=",i)
// }

// let c= "js";
// let i = 0;
// while(i<c.length){
//     console.log(c[i])
//     i++
// }

//N 2 

// let n = 10
// let i = 0
// let somme= 0
// while(i<=n){
//     somme=somme+i
// i++
// }
// console.log(somme)

// let produit = 10
// let i =! 0
// let somme=! 0
// while(i<=produit){
//     somme=somme*i
// i++
// }
// console.log(somme)

// let a = 5;
// let b = 9;
// a= 9
// b=5

//10
// let t =[15,9,10,17,8,14]
// function cherche(t, a){
//     if(t.includes(a))
//         console.log(a)
// }


// 11
// let n1=Number(prompt("ktab ra9m lawl"))
// let n2=Number(prompt("ktab ra9m tani"))
// let m1;
// let m2;

// if (n1>n2){
//     m1=n1
//     m2=n2
// }else if(n2>n1){
//     m1=n2
//     m2=n1
// }else{
//     console.log("rahom mtsawin")
// }
// console.log(m1, "howa ra9m lkbir ")
// console.log(m2, " howa ra9m sghir ")


// 12
// let A=Number(prompt("dakhl ra9l a"))
// let B=Number(prompt("dakhl ra9l b"))
// let x;
// if (A !== 0){
//     x=-B/A;

// }else if(B===0){
//     console.log("had lmo3adala 3andha hlol la nihaiya")
// }else{
//     console.log("had lmo3adala ma 3andhach 7al")
// }
// console.log(x)

//mn 12 tal 24 nhar larb3a



//tablu 1 nhar lkhmis 03/12

// let t=[]
// for (let i=0;i<10;i++){
//     let n=Number(prompt("saisir un nombre"))
//     t[i]=n
// }
// console.log(t)

//tab 2

// let t=[]
// let moy=0
// let som=0
// for(let i=0;i<4;i++){
//     let nbr=Number(prompt("saisir un nombre"))
//     t[i]=nbr
//     som+=nbr
    
// }
// moy=som/t.length
// console.log(moy)

//tab 3
// let t=[]
// let mx=0
// let sm=0
// for(let i =0 ; i<10;i++){
//     let nbr =Number(prompt("saisir un nombre"))
//     t[i]=nbr
//     if(nbr>mx){
//         mx=nbr
//     }
// }
// console.log(mx)

//tab4

// let t=[32,23,56,23,84,98,23,65]
// let element= 23
// let i=0
// let count=0
// while(i<t.length){
//     if(t[i]=== element)
//         count++
//     i++
// }
// console.log(count)

// let t=[32,24,23,56,23,84,98,23,65]
// let element=23
// let i=0
// let count=0
// let j=0
// while(i<t.length){
//     j=i+1
//     if(t[i]===element){
//         count++
//     }
//     while(j<t.length){
//     if(t[i]===t[j]){
//         console.log(t[i])
//         break

//     }
    
//     j++
//     }
//     i++
// }
// console.log("count et:",count,)


// let t=[32,24,23,56,23,84,98,23,65]
// let i=0
// let j=0
// while(i<t.length){
//     j=i+1

//     while(j<t.length){
//     if(t[i]>t[j]){
//         t.unshift(t[j])
        

//     }else if (t[j]<t[i]){
//         break
//     }
    
//     j++
//     }
//     i++
// }
// console.log(t)
// let noms=["Kamali", "Souhaili", "Ahmadi", "Jermoun"]
// let nom=prompt("saisir un nom")
// let i=0

// while(i<noms.length){
//     let langage
//     if (nom===noms[i]){
//         console.log("inscrit")
//         break;
//     }else {
//         langage=prompt("ktab achmn langage baghi t9ra java or c")
        
//     }if (langage==="java"||langage==="c"){
//         console.log("Inscription effectuée")
//         break
//     }else{
//         console.log("Nous ne proposons pas ce langage")
//         break
//     }
//     i++
// }


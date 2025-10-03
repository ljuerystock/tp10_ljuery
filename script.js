function somme(){
    var a = document.getElementById("t1").value; 
    var b = document.getElementById("t2").value;
    var c = Number(a) + Number(b); 
    document.getElementById("t3").value = c;
}

function diff(){
    var a = document.getElementById("t1").value; 
    var b = document.getElementById("t2").value;
    var c = Number(a) - Number(b); 
    document.getElementById("t3").value = c;
}

function produit(){
    var a = document.getElementById("t1").value; 
    var b = document.getElementById("t2").value;
    var c = Number(a) * Number(b); 
    document.getElementById("t3").value = c;
}

function reste(){
    var a = document.getElementById("t1").value; 
    var b = document.getElementById("t2").value;
    var c = Number(a) / Number(b); 
    document.getElementById("t3").value = c;
}

function reverse(){
    [document.getElementById("t1").value, document.getElementById("t2").value] = [document.getElementById("t2").value, document.getElementById("t1").value]
}

function check(){
    if(document.getElementById("t3").value %2==0) 
    {document.getElementById("t4").value = "Pair";}

    else{document.getElementById("t4").value = "Impair";}
}
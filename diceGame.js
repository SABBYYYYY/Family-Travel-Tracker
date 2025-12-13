function rollDie(){
    var p1=Math.floor(Math.random()*6+1);
    var p2=Math.floor(Math.random()*6+1);
    if(p1>p2){
        document.querySelector("h1").innerText="Player 1 wins!";
        document.querySelector(".p2 img").setAttribute("src","dicee/images/dice"+p2.toString()+".png");   
        document.querySelector(".p1 img").setAttribute("src","dicee/images/dice"+p1.toString()+".png");
    }
    else if (p1<p2){
        document.querySelector("h1").innerText="Player 2 wins!";
    }
    else{
        document.querySelector("h1").innerText="Its a draw";
    }
    document.querySelector(".p2 img").setAttribute("src","dicee/images/dice"+p2.toString()+".png");   
    document.querySelector(".p1 img").setAttribute("src","dicee/images/dice"+p1.toString()+".png");
}

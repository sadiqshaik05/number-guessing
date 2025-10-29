let num=Math.floor(Math.random()*100)
let count=0
let lastnum=0;
let usernum=0;
let gameActive=true
function validateinput(value){
    if(value.length>2){
        alert("you have to write a number between 0 to 99")
        document.getElementById('inp').value=value.slice(0,2)
    }
    let pattern=/\D/;
    if(pattern.test(value)){
        alert("non digit characters are not allowed")
        document.getElementById('inp').value=value.slice(0,value.length-1)
    }
}

function checkNumber(){
    count++
    lastnum=usernum
    usernum=document.getElementById('inp').value
    if(usernum==num){
        alert("you have predicted the number")
        window.location="index.html"
    }
    else{
        alert(`wrong prediction.you have ${3-count} chances left`)
        if(count==3){
            alert(`game over, the number was ${num}`)
            gameActive=false
            window.location="index.html"
        }
        if(gameActive){
            if(usernum>num){
                alert(`hint:the number is in between ${lastnum} and  ${usernum}`)
            }
            if(usernum<num){
                alert(`hint:the number is in between ${usernum} and 100`)
            }
        }
    }
}
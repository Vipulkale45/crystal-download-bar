/*let tm = setTimeout(function(){
    console.log("hello vishal ! how are you")
}, 2000)

clearTimeout(tm)

let tn = setInterval(function(){
    console.log("hello vishal ! how are you")
}, 2000)

clearInterval(tn)


let count = 10;
let interval = setInterval(function(){
    if(count>=0){ 
        console.log(count);
        count--;
       
    }else{
        clearInterval(interval)
    }
   
}, 1000)
*/

let count=0;
let seconds = 5;
let progress = document.querySelector(".progress-bar")
let percentText = document.querySelector("#percentText")


let intv = setInterval(function(){
    if(count<=99){
        count++;
        progress.style.width=`${count}%`;
        percentText.innerText=`${count}%`;
    }
    else{
        document.querySelector("h2").textContent="Downloaded....."
        clearInterval(intv)
    }
}, (seconds*1000)/100
);
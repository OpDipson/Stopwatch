const timerel=document.getElementById("display");
const startel=document.getElementById("start");
const stopel=document.getElementById("stop");
const resetel=document.getElementById("reset");

let hours=0;
let minutes=0;
let seconds=0;
let timer=null;


function timerupdate()
{
    let h=String(hours).padStart(2,"0");
    let m=String(minutes).padStart(2,"0");
    let s=String(seconds).padStart(2,"0");

    timerel.textContent=`${h}:${m}:${s}`;
}

startel.addEventListener("click",function()
{
    if(timer!=null)return;
     timer=setInterval(function()
{
    seconds++;
    if(seconds===60){
        seconds=0;
        minutes++;
    }
    if(minutes===60){
        minutes=0;
        hours++;
    }
timerupdate();

},1000);
});

stopel.addEventListener("click",function()
{
clearInterval(timer);
timer=null;
});

resetel.addEventListener("click",function()
{
    clearInterval(timer);
    timer=null;
    hours=0;
    minutes=0;
    seconds=0;
    timerupdate();
});

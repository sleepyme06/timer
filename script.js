// selecting (refer html for ids)
let timer=document.querySelector("#timer-show")
let hours=document.querySelector("#hours")
let minutes=document.querySelector("#minutes")
let seconds=document.querySelector("#seconds")
let btn=document.querySelector("#sub")
let pause=document.querySelector("#pause")
let reset=document.querySelector("#reset")

let inputSection = document.querySelector("#input-section")
let timerSection = document.querySelector("#timer-section")

let inputs=document.querySelectorAll('input[type="number"]')

//inputs ->kinda validating and saving values to conter for inCount
// 00:25:00 for 25 min timer 
// why itialise hr,min,sec when deafult value is set in html? 
let sec=0,min=0,hr=0, inCount=0,dis,pauseCount=0,resume,isPaused=false
function clampInput(val,max){
    if(val<0||Number.isNaN(val)) return 0
    if(val>max)return max
    // take min 5.5 no sense as it has h:m:s space
    return Math.floor(val)
}
seconds.addEventListener("input",()=>{
    sec=clampInput((seconds.valueAsNumber),59)
    seconds.value=sec
    // console.log(sec)
})
minutes.addEventListener("input",()=>{
    min=clampInput(minutes.valueAsNumber,59)
    minutes.value=min
    // console.log(min)
})
hours.addEventListener("input",()=>{
    hr=clampInput(hours.valueAsNumber,12)
    hours.value=hr
    // console.log(hr)
})

// (00:02:00)->120sec ->00:01:59....
function leadingzero(tI){
    return tI < 10 ? "0" + tI : String(tI);
}
function formatTime(timeInput){
    const h=leadingzero(Math.floor(timeInput/3600))
    const m=leadingzero(Math.floor((timeInput%3600)/60))
    const s=leadingzero(Math.floor(timeInput%60))
    return `${h}:${m}:${s}`
}

// start timer
function start(){
    // clear previous interval so clicks don't stack
    if (dis) clearInterval(dis)
    dis=setInterval(() => {
    timer.innerText=formatTime(inCount)
    inCount--
    if (inCount<0){
        clearInterval(dis)
        alert("times up bitch")
    } 
    }, 1000);
}
timer.innerText=formatTime(0)
btn.addEventListener("click",(e)=>{
    e.preventDefault()
    // hours.disabled=true
    // minutes.disabled=true
    // seconds.disabled=true
    // converting 00:25:00 to seconds   
    inCount=(hr * 3600) + (min *60) + sec
    if(inCount===0){alert("re-enter bish"); return}
    // Hide inputs, show timer
    inputSection.classList.add("hidden")
    timerSection.classList.remove("hidden")
    start()
    // console.log(inCount)
})

reset.addEventListener("click",function(e){
    e.preventDefault()
    if (dis) clearInterval(dis)
    hours.value=0
    minutes.value=0
    seconds.value=0
    hr=sec=min=inCount=0
    timer.innerText=formatTime(0)
    // hours.disabled=false
    // minutes.disabled=false
    // seconds.disabled=false
    // Show inputs, hide timer
    inputSection.classList.remove("hidden")
    timerSection.classList.add("hidden")
})

function resumeTimer(){
    // restore remaining seconds, remove button, then resume
    inCount = pauseCount
    resume.remove()
    isPaused = false
    start()
}
function pau(){
    pauseCount = inCount
    isPaused = true
    if (dis) clearInterval(dis)
    // create resume button only if it doesn't already exist
    if (!resume || !document.body.contains(resume)) {
        resume = document.createElement("button")
        resume.innerText = "Resume";
        resume.id="resume"
        document.body.appendChild(resume)

        resume.addEventListener("click",function(e){
            e.preventDefault()
            resumeTimer()
        })
    }
}

pause.addEventListener("click",function(e){
    e.preventDefault()
    pau()
})
inputs.forEach((input,index) => {
    input.addEventListener("keydown",function(e){
    if(e.key==="ArrowRight"){
        inputs[index+1]?.focus()
    }
    else if(e.key==="ArrowLeft"){
        inputs[index-1]?.focus()
    }
})
});

document.addEventListener("keydown",(e)=>{
    if(e.key=="Enter"){
    e.preventDefault()
    inCount=(hr * 3600) + (min *60) + sec
    if(inCount===0){alert("re-enter bish"); return}
    inputSection.classList.add("hidden")
    timerSection.classList.remove("hidden")
    start()
    }
    
    if(e.key===" " &&!timerSection.classList.contains("hidden")){
        e.preventDefault()
        if(isPaused){
            resumeTimer()
        } else {
            pau()
        }
    }
})


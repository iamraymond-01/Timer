
let hrs = 0;
let min = 0;
let sec = 0;
let timer;

const display = document.getElementById("display")

const showtime = () => {
    let h = hrs < 10 ? "0" + hrs : hrs
    let m = min < 10 ? "0" + min : min
    let s = sec < 10 ? "0" + sec : sec
    display.innerHTML = `<h1>${h} : ${m} : ${s}<?h1>`
}

const submitCounts = () => {
    hrs = Number(document.getElementById("inputHour").value)
    min = Number(document.getElementById("inputMin").value)
    sec = Number(document.getElementById("inputSec").value)
    showtime()
}

const decreaseCount = () => {
    clearInterval(timer)
    timer = setInterval(() => {
        if (hrs === 0 && min === 0 && sec === 0) {
            clearInterval(timer)
        } else {
            if (sec > 0) {
                sec--
            } else {
                if (min > 0) {
                    min--
                    sec = 59
                } else {
                    if (hrs > 0) {
                        hrs--
                        min = 59
                        sec = 59
                    }
                }
            }
            showtime()
        }
    }, 1000)

}

const startCount = () => {
    timer = setInterval(() => {
        decreaseCount()
    }, 1000)
    document.getElementById("startbtn").innerText = "Start"
    
}



const resetCount = () => {
    clearInterval(timer)
    display.innerHTML = `<h1>00 : 00 : 00</h1>`
    inputHour.value = `Input Hour(s)`
    inputMin.value = `Input Minute(s)`
    inputSec.value = `Input Second(s)`
}

const pauseCount = () => {
    clearInterval(timer)
    document.getElementById("startbtn").innerText = "Resume"
}
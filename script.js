const totalWorkout = document.getElementById("total-workout")

const rep = document.getElementById("rep")
const HNum = document.getElementById("HNum") 
const btn = document.getElementById("em2")

// const repB = document.querySelectorAll(".repB")

// streak
btn.addEventListener("click",()=>{
    let count = parseInt(HNum.innerText)
    count++
    HNum.innerText = count
    console.log(typeof(HNum.innerText));
    
    if (count === 7){
        div.innerHTML=`
        <div class="Rtext">
            <h2>🔥 Streak increased to 7 days! Keep it up!</h2>      
            <p>5 hours ago</p>
        </div>
    `
    activityFeedText.appendChild(div)
    }else{

}
})


const addToHeader = document.querySelectorAll(".add-to-header")
let workout = []
let reps =[]


// rep
addToHeader.forEach(btn=>{
    btn.addEventListener("click",()=>{
        let countreps = parseInt(rep.innerText)
        countreps++
        rep.innerText=countreps


        // rep count in button
        const repB = btn.querySelector(".repB")

        let repBCount = parseInt(repB.innerText)
        repBCount++
        repB.innerText = repBCount
        // console.log(repB);

        // pushup rep activity feed
        const pushrep = document.createElement("div")
        if(parseInt(repB.innerText)==25 && repB.id === "pushUp"){
        pushrep.innerHTML=`
            <div class="Rtext">
                <h2>✅ Completed Push-Up Challenge - 25 reps</h2>
                <p>2 hours ago</p>
            </div>`
        activityFeedText.appendChild(pushrep)
        }else{

        }
        
        // sprints rep
        const sprints = document.createElement("div")
        
        if(parseInt(repB.innerText)==15 && repB.id === "sprints"){
            sprints.innerHTML=`
                <div class="Rtext">
                     <h2>✅ Completed High-Intensity Sprints - 15</h2>
                    <p>Yesterday</p>
                </div>`
                activityFeedText.appendChild(sprints)
            }else{

            }

        const yoga = document.createElement("div")
        
        if(parseInt(repB.innerText)==30 && repB.id === "yoga"){
            yoga.innerHTML=`
                <div class="Rtext">
                     <h2>✅ Completed Yoga Flow Session - 30</h2>
                    <p>Yesterday</p>
                </div>`
                activityFeedText.appendChild(yoga)
            }else{

            }


        const Crep = document.createElement("div")
        if(countreps === 100){
            Crep.innerHTML = `
            <div class="Rtext">
                <h2>💪 You are stronger than you think!</h2>
                <p>Yesterday</p>
            </div>
            `
            activityFeedText.appendChild(Crep)
                            
        }

})



})



let cal = []
let time = []
let timeo = 0
let calo = 0

// workout,cal,min
addToHeader.forEach(btn=>{
    btn.addEventListener("click",(e)=>{
        const card = e.target.closest(".cccards")
        
        timeo += parseInt(card.dataset.time)
        minutes.innerText = timeo

        calo += parseInt(card.dataset.cal)
        calories.innerText = calo
        
        const info = {
            id: Number(card.dataset.id),
            time: Number(card.dataset.time),
            cal: Number(card.dataset.cal),
            workoutNum: 1     
        }

    addToheader(info)

    })
})

function addToheader(info){
    const existing = workout.find(item => item.id == info.id)
    const existingTime = time.find(item => item.times == info.times)
    const existingCal = cal.find(item => item.cal == info.cal)
    if ( existing) {
        
        existing.workoutNum++
        // existingTime.time += info.time
        // existingCal.cal += info.cal
    } else { 
        workout.push(info);
        
    }



    totalWorkout.innerText = workout.length
    
    // minutes.innerText = time.length
    // calories.innerText = cal.length

    // minutes.innerText = totalTime
}



// update card
const activityFeedText = document.getElementById("updated")

const div = document.createElement("div")


// cal min

const calories = document.getElementById("calories")
const minutes = document.getElementById("minutes")


// addToHeader.forEach(btn=>{
//     btn.addEventListener("click",(e)=>{
//         const card = e.target.closest(".cccards")

//         // timeo += parseInt(card.dataset.time)
//         // calories.innerText = timeo
//         // const min = card.querySelector(".min")
//         // if(min.id==="Pmin" || min.id==="Imin"){
//         //     calo += parseInt(min.innerText)
//         //     calories.innerText = parseInt(calo)
//         // }
//     })
// })
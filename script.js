const {DateTime}=luxon;

function calculateAge(){
    let birthDate=document.querySelector(".date").value;
    birthDate=DateTime.fromISO(birthDate);
    let currentDate=DateTime.now();
    if(!birthDate.isValid || birthDate>currentDate){
        document.querySelector('.js-result').innerHTML="Enter a valid date";
        return;
    }
    let yearDiff=Math.floor(currentDate.diff(birthDate, 'years').years);
    let afterYears=birthDate.plus({ years: yearDiff });
    let monthDiff=Math.floor(currentDate.diff(afterYears, 'months').months);
    let afterMonths=afterYears.plus({months: monthDiff});
    let dayDiff=Math.floor(currentDate.diff(afterMonths, 'days').days);
    updateAge(yearDiff, monthDiff, dayDiff)

}
function updateAge(years, months, days){
        document.querySelector('.js-result').innerHTML=`
            You are ${years} year${(years!=1)?'s':''} and ${months} month${(months!=1)?'s':''} and ${days} day${(days!=1)?'s':''} old.
        `;
    
}
document.querySelector(".date").addEventListener(('keydown'), (event)=>{
    if (event.key==='Enter'){
        calculateAge();
    }
});
document.querySelector(".calculate-button").addEventListener(('click'), ()=>{
    calculateAge();
});
const dateInput = document.querySelector(".date");
const button = document.querySelector(".calculate-button");

button.disabled = true;

dateInput.addEventListener("input", () => {
    button.disabled = dateInput.value === "";
});

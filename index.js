const endDate = new Date ("30 march, 2025 12:00:00").getTime();
const startDate = new Date ().getTime();

function updateTimer () {
    const now = new Date().getTime();

    const distanceCovered = now - startDate;
    const distancePending = endDate - now;

    // calculate days/hrs/mins/secs
    // 1 day = 24 * 60 * 60 * 1000
    const days = Math.floor(distancePending / (24 * 60 * 60 * 1000));
    const hrs = Math.floor((distancePending % (24 * 60 * 60 * 1000)/ (24 *60 * 60 * 1000)));
    const mins = Math.floor((distancePending % (60 * 60 * 1000))/ (60 * 1000));
    const secs = Math.floor((distancePending % (60 * 1000)) / (1000));

   // populate in UI
   document.getElementById("days").innerHTML = days;
   document.getElementById("hours").innerHTML = hrs;
   document.getElementById("minutes").innerHTML = mins;
   document.getElementById("seconds").innerHTML = secs;

}

setInterval(updateTimer,1000);
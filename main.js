//INLINE EVENT HANDLER APPROACH (Rubric: Form Validations & Events - 10 pts)
function selectSongInline(button) {
    button.style.backgroundColor = "#4CAF50";
    button.textContent = "Added ✔";
    alert("Song added to playlist");
}




//LISTENER-BASED EVENT HANDLERS (Rubric: Listener Approach - 10 pts)
document.addEventListener("DOMContentLoaded", () => {

    //form validation for Time Slot
    const timeForm = document.querySelector(".time-form");
    const dateInput = document.getElementById("date");
    const startInput = document.getElementById("start");
    const endInput = document.getElementById("end");

    timeForm.addEventListener("change", () => { 
        
        if (startInput.value && endInput.value && startInput.value >= endInput.value) {
            endInput.style.border = "2px solid red"; 
            alert("End time must be later than start time."); 
        } else {
            endInput.style.border = "1px solid #ccc";
        }
    });


    //Add to Playlist Button 
    const addBtn = document.getElementById("addPlaylistBtn");

    addBtn.addEventListener("click", function(event) { 
        event.preventDefault();

        let start = document.getElementById("timeStart").value;
        let end = document.getElementById("timeEnd").value;

        //form Validation Check
        if(start === "" || end === "" || start >= end){ 
            alert("Please enter a valid timeslot.");
            return;
        }

        //change Button Styling
        addBtn.style.backgroundColor = "#4CAF50";
        addBtn.textContent = "Added to Playlist ✅";

        //(Window Object: setTimeout)
        setTimeout(() => {
            addBtn.textContent = "Add to Current Playlist";
        }, 2000);
    });

});




//SAVE TIMESLOT BUTTON LOGIC (Listener Event+ Validation + Style Manipulation)
document.getElementById("saveTimeslotBtn").addEventListener("click", function () {
  const date = document.getElementById("date").value;
  const start = document.getElementById("start").value;
  const end = document.getElementById("end").value;

  //form Validation
  if (!date || !start || !end) {
    alert("Please enter date and both time fields.");
    return;
  }

  alert(`Timeslot Saved:\n${date} — ${start} to ${end}`);


  this.style.backgroundColor = "#28a745";
  this.style.color = "white";
  this.innerText = "Saved!";
  setTimeout(() => {
    this.style.backgroundColor = "";
    this.style.color = "";
    this.innerText = "Save Timeslot";
  }, 2000);
});




//SEARCH BAR LIVE FILTER (Event Type: keyup) (Event Types - 10 pts)
//Demonstrates loop & string manipulation
const searchInput = document.getElementById("searchInput");
const rows = document.querySelectorAll(".results-table tbody tr");

searchInput.addEventListener("keyup", () => { 
    let value = searchInput.value.toLowerCase();

    rows.forEach(row => {
        let song = row.children[0].textContent.toLowerCase();
        row.style.display = song.includes(value) ? "" : "none";
    });
});




//OBJECT PROPERTIES (Rubric: Properties - 10 pts)
//Demonstrates object creation, updating properties, and adding new ones
let radioHost = {
    name: "Rafi",
    showName: "Morning Melodies",
    yearsExperience: 5
};

radioHost.yearsExperience++; 
radioHost.specialty = "EDM Music";

console.log("Radio Host Info:", radioHost);



//display object property in DOM
document.querySelector(".footer-left").textContent = `Host: ${radioHost.name}`;




//CLASS / PROTOTYPE (Rubric: Advanced Concepts - 10 pts)
//Demonstrates object-oriented programming
class Song {
    constructor(title, artist) {
        this.title = title;
        this.artist = artist;
    }

    announce() {
        console.log(`${this.title} by ${this.artist} is added to your playlist.`);
    }
}

let demoSong = new Song("Summer Drive", "DJ Nova");
demoSong.announce();




//LOOP EXAMPLE (Rubric: JavaScript Fundamentals - Loops)
//Highlights songs starting with "S"
const playlistRows = document.querySelectorAll(".playlist-box tbody tr");

for(let r of playlistRows){
    let songName = r.children[0].textContent;

    if(songName.charAt(0) === "S"){
        r.style.backgroundColor = "#f2f2ff";
    }
}

console.log('Hello World!')
let UserName = "Nameless"
let ResumeDownloaded = false
let Deadline = new Date(2042-6-9)
let CurrentDate = new Date(1-1-1)
Greeting()

function Greeting(){
    UserName = prompt("What is the owner's name?")
    alert("Wassup you! The name's " + UserName + ", and this is my portfolio!")
}

function CalculateDeadline(){
    CurrentDate = Date.now()
    Deadline = new Date(prompt("What is the due date? (Format: year-month-day)"))
    alert(Math.ceil((Deadline - CurrentDate) / 86400000))
}
function DownloadButtonPressed(){
    if (ResumeDownloaded == false){
        alert("Resume Downloaded Successfully!")
        ResumeDownloaded = true
    }
}
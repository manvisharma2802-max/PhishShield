window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script3 = function()
{
  var player = GetPlayer();

var today = new Date();

var day = today.getDate();
var month = today.getMonth() + 1; // Months are 0-based
var year = today.getFullYear();

// Add leading zero
day = day < 10 ? "0" + day : day;
month = month < 10 ? "0" + month : month;

// Format: DD/MM/YYYY
var formattedDate = day + "/" + month + "/" + year;

player.SetVar("SystemDate", formattedDate);
}

window.Script4 = function()
{
  var player = GetPlayer();

// ===== 1️⃣ Ask for User Name =====
var name = prompt("Please enter your full name as it should appear on the certificate:");

if (!name || name.trim() === "") {
    alert("Name is required to generate the certificate.");
    return;
}

// Format name (Proper Case)
name = name.toLowerCase().replace(/\b\w/g, function(l){ return l.toUpperCase(); });

// Save name to Storyline
player.SetVar("UserName", name);


// ===== 2️⃣ Generate Certificate ID =====
var now = new Date();
var year = now.getFullYear();
var month = ("0" + (now.getMonth() + 1)).slice(-2);
var day = ("0" + now.getDate()).slice(-2);
var hours = ("0" + now.getHours()).slice(-2);
var minutes = ("0" + now.getMinutes()).slice(-2);
var seconds = ("0" + now.getSeconds()).slice(-2);

var certID = "PS-" + year + month + day + "-" + hours + minutes + seconds;

player.SetVar("CertificateID", certID);


// ===== 3️⃣ Hide Download Button =====
var downloadBtn = document.querySelector('[data-acc-text="btnDownload"]');
if (downloadBtn) downloadBtn.style.display = "none";


// ===== 4️⃣ Print Certificate =====
setTimeout(function() {
    window.print();

    // ===== 5️⃣ Show Button Again =====
    if (downloadBtn) downloadBtn.style.display = "block";
}, 500);
}

};

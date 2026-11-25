function alerttwo() {
     alert("Login Sccessfully");
}
console.log(alert);


let iswhite = true;
function theme() {
    let button = document.getElementById("btn1");
    if(iswhite == true) {
    document.body.style.background = "#181616";
    button.innerHTML = "🌙";
    iswhite = false;
}
else {
    document.body.style.background = "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
    button.innerHTML = "☀️";
    iswhite = true;
}
}

function toggleMenu() {
    let menu = document.querySelector(".menu");
    menu.hidden = !menu.hidden;
}



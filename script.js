document.getElementById("loveForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name1 = document.getElementById("name1").value.trim().toLowerCase();
    let name2 = document.getElementById("name2").value.trim().toLowerCase();
    let result = 0;

    if ((name1.includes("يعقوب") && name2.includes("لجين")) ||
        (name1.includes("لجين") && name2.includes("يعقوب"))) {
        result = 100;
    } else {
        result = Math.floor(Math.random() * 101);
    }

    document.getElementById("result").innerHTML =
        `💘 نسبة الحب بين ${name1} و ${name2} هي: ${result}% 💘`;
});

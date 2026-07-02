let input = document.getElementById("box");
let button = document.querySelectorAll("button");
let str = "";
let arr = Array.from(button);
arr.forEach(button => {
    button.addEventListener("click",function(element) {
        if (element.target.innerHTML == "=") {
            str = eval(str);
            input.value = str;
        }
         else {
            if (element.target.innerHTML == "AC") {
                str = "";
                input.value = str;
            }
            else if (element.target.innerHTML == "DEL") {
                str = str.substring(0,str.length-1);
                input.value = str;
            }
             else {
                 str += element.target.innerHTML;
                 input.value = str;
            }
        }
    })
});


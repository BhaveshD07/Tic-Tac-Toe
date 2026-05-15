const boxes = document.querySelectorAll(".box")
const resetbtn = document.querySelector("#resbtn")
const msgpara = document.querySelector("#msgpara")


let turnO = true
const winpattern = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];
const resetgame = () => {
    enablebtn()
    document.querySelector(".msgcont").classList.add("hide")
    turnO=true

}
resetbtn.addEventListener("click",resetgame)

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerText = "O"
            turnO = false
        }
        else {
            box.innerText = "X"
            turnO = true
        }
        box.disabled = true
        checkwinner()
    })
})

const checkwinner = () => {
    for (pattern of winpattern) {
        let val1 = boxes[pattern[0]].innerText
        let val2 = boxes[pattern[1]].innerText
        let val3 = boxes[pattern[2]].innerText
        if (val1 != "" && val2 != "" && val3 != "") {
            if (val1 == val2 && val2 == val3) {
                winner(val1)
            }
        }
    }
}


const winner = (val) => {
    msgpara.innerText = `The Winner is ${val}`
    document.querySelector(".msgcont").classList.remove("hide")
    disablebtn()
}

const disablebtn = () => {
    for (box of boxes) {
        box.disabled = true
    }
}
const enablebtn = () => {
    for (box of boxes) {
        box.disabled = false
        box.innerText=""
    }
}
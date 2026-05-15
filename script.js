const boxes = document.querySelectorAll(".box")
const resetbtn = document.querySelector("#resbtn")
const wincont = document.querySelector(".wincont")
const winpara = document.querySelector("#win")

const winpattern = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
]

let turnO = true;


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
const showwinner = (winner) => {
    winpara.innerText = `The Winner is ${winner}`
    wincont.classList.remove("hide")
    disablebtns()
}
const disablebtns = () => {
    for (box of boxes) {
        box.disabled = true
    }
}
const enablebtns = () => {
    for (box of boxes) {
        box.disabled = false
        box.innerText = ""
    }
}
const checkwinner = () => {
    for (let pattern of winpattern) {

        let val1 = boxes[pattern[0]].innerText
        let val2 = boxes[pattern[1]].innerText
        let val3 = boxes[pattern[2]].innerText

        if (val1 != "" && val2 != "" && val2 != "") {
            if (val1 === val2 && val2 === val3) {
                showwinner(val1)

            }
        }

    }
}

const resetgame = () => {
    turnO = true
    enablebtns()
    wincont.classList.add("hide")

}
resetbtn.addEventListener("click", resetgame)

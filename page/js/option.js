
const buttons = document.querySelectorAll(".tog-button")
const toggleContents = document.querySelectorAll(".content-toggle")

let tagetHeightArray = []

buttons.forEach((button,index) => {

    const targetId = button.dataset.target    
    const foldUdBoxScrollHeight = document.querySelector(targetId).scrollHeight
    tagetHeightArray.push(foldUdBoxScrollHeight)
    
    const foldUdBox = document.querySelector(targetId)
    
    foldUdBox.style.height = `${tagetHeightArray[index]}px`

    button.addEventListener("click", () => {
        handleBtnClick(foldUdBox, tagetHeightArray[index])
        
    })
})

function handleBtnClick(foldUdBox, tagetHeight) {
    toggleContents.forEach((toggleContent) => {

        if (foldUdBox == toggleContent && foldUdBox.clientHeight == 0) {
           
            foldUdBox.style.height = `${tagetHeight}px`
        }
        else {
            toggleContent.style.height = "0px"
        }
    })
}
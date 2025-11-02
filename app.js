const hireBtn = document.getElementById("hireBtn")
const popupContainer = document.querySelector(".popup-container")
const closeBtn = document.querySelectorAll(".closeBtn")


hireBtn.addEventListener("click" , () => {
    popupContainer.classList.remove("active")
})

closeBtn.forEach(btn => {
    btn.addEventListener("click", () => {
        popupContainer.classList.add("active")
    })
})



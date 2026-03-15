document.addEventListener("DOMContentLoaded", ()=>{
    Students.forEach(pr => {
        let div = document.createElement("div")
        div.classList.add("col-3", "mt-2")
        div.innerHTML = `
        <div class="card" style="width: 18rem;">
                <img src="${pr.Rasm}" class="card-img-top" alt="...">
                <div class="card-body">
                    <h5 class="card-title">${pr.FIO}</h5>
                </div>
            </div>
            
     `
     document.querySelector(".row").append(div)
    })
})
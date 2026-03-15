document.addEventListener("DOMContentLoaded", ()=>{
    // Global Students array ni olish
    if(typeof Students === 'undefined') {
        Students = JSON.parse(localStorage.getItem("Students")) || []
    }

    document.querySelector("#sendBtn").addEventListener("click", (e)=>{
        e.preventDefault()
        
        let FIO = document.querySelector("#FIO").value.trim()
        let Rasm = document.querySelector("#Rasm").value.trim()
        let Kurs = document.querySelector("#category").value
        let Group = Kurs + " guruh bitiruvchisi"

        if(FIO && Rasm && Kurs) {
            Students.push({
                id: Students.length + 1,
                FIO: FIO,
                Kurs: Kurs,
                Rasm: Rasm,
                Group: Group
            })

            localStorage.setItem("Students", JSON.stringify(Students))
            
            console.log("Qo'shildi:", Students);
            

            document.querySelector("#FIO").value = ""
            document.querySelector("#Rasm").value = ""
            document.querySelector("#category").value = "Front-End dasturlash"
            
            
        }  
            
        
    })
})
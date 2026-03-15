let Students = []
if(localStorage.getItem("Students")){
    Students = JSON.parse(localStorage.getItem("Students"))
}else{
    let script = [
    {
        id: 3,
        FIO: "YARKULOV AKBARJON",
        Kurs: "Front-End dasturlash",
        Rasm: "https://sensorika.academy/uploads/posts/2026-02/thumbs/photo_21_2026-02-19_09-42-11.webp",
        Group: "FRONT-END 54-guruh bitiruvchisi"
    },
]



        Students = Students.concat(script)
        localStorage.setItem("Students", JSON.stringify(Students))

}






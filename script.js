var name = document.getElementById("fullname")
var Data_Structure = document.getElementById("Data Structure")
var java = document.getElementById("java")
var Data_science = document.getElementById("Data science")
var machine_learning = document.getElementById("machine learning")
var deep_learning = document.getElementById("deep learning")
var calcButton = document.getElementById('btn')
var op = document.getElementById('out')

calcButton.addEventListener('click',()=>{
    var d = Number.parseInt(Data_Structure.value)
    var j = Number.parseInt(java.value)
    var ds = Number.parseInt(Data_science.value)
    var m = Number.parseInt(machine_learning.value)
    var dl = Number.parseInt(deep_learning.value)
    if(d < 0 || d > 100 || j < 0 || j > 100 || ds < 0 || ds > 100 || m < 0 || m > 100 || dl < 0 || dl > 100)
    {
        op.innerHTML="Invalid Credentials"
    }
    else{
        let total = d+j+ds+m+dl;
        let percentage = (total/500)*100
        op.innerHTML= "you've got "+percentage.toFixed(2)+" %"
    }
})
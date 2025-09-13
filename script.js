function calcular(){
    const num1 = document.getElementById('temp').value;

    const resultado = (parseInt(num1) - 32) * 5/9
    window.alert("la temperatura calculada es: " +resultado+"°C");
}
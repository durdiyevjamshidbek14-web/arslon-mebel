function hisobla (){
const narx = document.getElementById('mebelTuri').value;
const soni = document.getElementById('soni').value;
const jami = narx * soni;
document.getElementById('natija').textContent = ' Jami: ' + jami.toLocaleString() + " so'm"; 
}
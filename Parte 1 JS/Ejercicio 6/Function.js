
function formulario() {
document.getElementById('myForm').addEventListener('submit', function(event) {
            event.preventDefault(); 
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const age = document.getElementById('age').value;
            
            if (name === '' || email === '' || age === '') {
                alert('Debe completar todos los campos');
            } else {
                alert('Formulario enviado correctamente');
            }
})}; 
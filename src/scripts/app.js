
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('shipping-form');
    const resultSection = document.getElementById('result');
    
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const name = document.getElementById('customer-name').value;
        const weight = parseFloat(document.getElementById('package-weight').value);
        const distance = parseInt(document.getElementById('distance').value);
        const discountCode = document.getElementById('discount-code').value;

        if (!name || isNaN(weight) || weight <= 0 || isNaN(distance) || distance <= 0) {
            alert('Por favor, complete todos los campos obligatorios con valores válidos.');
            return;
        }

        
        const costoPeso = weight * 2.0;
        const costoDistancia = distance * 0.05;
        const subtotal = costoPeso + costoDistancia;

        let descuento = 0;
        if (discountCode === 'WEB10') {
            descuento = subtotal * 0.10;
        } else if (discountCode === 'WEB20') {
            descuento = subtotal * 0.20;
        } else if (discountCode) {
            alert('Código no válido, no se aplicó descuento.');
        }

        const totalConDescuento = subtotal - descuento;
        const impuesto = totalConDescuento * 0.08;
        const totalFinal = totalConDescuento + impuesto;

        resultSection.innerHTML = `
            <h3>Resultado</h3>
            <p>Nombre del cliente: ${name}</p>
            <p>Costo por peso: $${costoPeso.toFixed(2)}</p>
            <p>Costo por distancia: $${costoDistancia.toFixed(2)}</p>
            <p>Subtotal: $${subtotal.toFixed(2)}</p>
            <p>Descuento aplicado: $${descuento.toFixed(2)}</p>
            <p>Impuesto: $${impuesto.toFixed(2)}</p>
            <p>Total final: $${totalFinal.toFixed(2)}</p>
        `;
    });
});
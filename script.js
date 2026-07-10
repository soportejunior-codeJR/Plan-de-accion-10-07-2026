/**
 * Filtra de forma dinámica las filas de la tabla de prioridades
 * según la categoría de dependencia de la base de datos centralizada.
 * 
 * @param {string} category - Categoría seleccionada ('all', 'critica', 'media')
 */
function filterTable(category) {
    // 1. Obtener todas las filas de datos de la tabla
    const tableRows = document.querySelectorAll('#priorityTable tbody tr');
    
    // 2. Modificar clases activas en los botones de filtrado
    const buttons = document.querySelectorAll('.filter-container .btn');
    buttons.forEach(button => {
        button.classList.remove('active');
    });
    
    // Añadir clase activa al botón que disparó el evento
    const clickedButton = event.currentTarget;
    if (clickedButton) {
        clickedButton.classList.add('active');
    }

    // 3. Ocultar o mostrar filas basado en el atributo data-dep
    tableRows.forEach(row => {
        const dependencyType = row.getAttribute('data-dep');
        
        if (category === 'all') {
            row.style.display = ''; // Muestra todas
        } else if (dependencyType === category) {
            row.style.display = ''; // Muestra coincidencia exacta
        } else {
            row.style.display = 'none'; // Oculta el resto
        }
    });
}
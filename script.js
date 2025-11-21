document.addEventListener('DOMContentLoaded', () => {
    // Select all buttons with the class 'toggle-btn'
    const buttons = document.querySelectorAll('.toggle-btn');

    // Loop through each button and attach an event listener
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            // Get the spot number from the custom data attribute
            const spotNumber = button.getAttribute('data-spot');
            
            // Construct the ID of the corresponding details section
            const detailsElement = document.getElementById(`details-${spotNumber}`);

            // Toggle the 'hidden' class to show or hide the details
            if (detailsElement.classList.contains('hidden')) {
                detailsElement.classList.remove('hidden');
                button.textContent = 'Hide Details'; // Update button text
            } else {
                detailsElement.classList.add('hidden');
                button.textContent = 'Toggle Details'; // Update button text
            }
        });
    });

    console.log("Website interactivity loaded successfully!");
});
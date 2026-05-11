function openPopup(id) {
    const popup = document.getElementById(id);
    popup.style.display = 'block';
    // Bring to front
    popup.style.zIndex = getHighestZIndex() + 1;
}

function closePopup(id) {
    document.getElementById(id).style.display = 'none';
}

function getHighestZIndex() {
    return Math.max(
        ...Array.from(document.querySelectorAll('.popup'))
            .map(el => parseFloat(window.getComputedStyle(el).zIndex) || 0),
        1000
    );
}

// Dragging Logic
document.querySelectorAll('.popup').forEach(popup => {
    const header = popup.querySelector('.popup-header');
    let isDragging = false;
    let offset = { x: 0, y: 0 };

    header.addEventListener('mousedown', (e) => {
        isDragging = true;
        // Bring to front on click
        popup.style.zIndex = getHighestZIndex() + 1;
        
        const rect = popup.getBoundingClientRect();
        offset.x = e.clientX - rect.left;
        offset.y = e.clientY - rect.top;
        
        // Disable text selection during drag
        document.body.style.userSelect = 'none';
    });

    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;

        let left = e.clientX - offset.x;
        let top = e.clientY - offset.y;

        // Apply new position
        // Since we have translate(-50%, -50%) in CSS, we need to handle it.
        // For simplicity in dragging, we'll remove the transform and use absolute coords.
        popup.style.transform = 'none';
        popup.style.left = left + 'px';
        popup.style.top = top + 'px';
    });

    document.addEventListener('mouseup', () => {
        isDragging = false;
        document.body.style.userSelect = 'auto';
    });
});

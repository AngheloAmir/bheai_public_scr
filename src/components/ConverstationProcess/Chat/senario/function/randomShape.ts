export function getRandomColor() {
    return '#' + Math.floor(Math.random()*16777215).toString(16);
}

export function getRandomShape(canvas :any) {
    const context = canvas.getContext('2d');
    const shapeType = Math.floor(Math.random() * 5); // Randomly choose between 0 and 4 for different shapes
    const x  = Math.random() * canvas.width;
    const y  = Math.random() * canvas.height;
    let size = Math.random() * 70 + 25;
    context.fillStyle = getRandomColor();
    
    switch(shapeType) {
        case 0: // Rectangle
            context.fillRect(x, y, size, size);
            break;
        case 1: // Circle
            context.beginPath();
            context.arc(x, y, size, 0, 2 * Math.PI);
            context.fill();
            break;
        case 2: // Triangle
            size = Math.random() * 100 + 50;
            context.beginPath();
            context.moveTo(x, y);
            context.lineTo(x + size, y);
            context.lineTo(x + size / 2, y - size);
            context.closePath();
            context.fill();
            break;
        case 3: // Line
            const x2 = Math.random() * canvas.width;
            const y2 = Math.random() * canvas.height;
            context.beginPath();
            context.moveTo(x, y);
            context.lineTo(x2, y2);
            context.stroke();
            break;
        case 4: // Ellipse
            context.beginPath();
            context.ellipse(x, y, size / 2, size / 3, 0, 0, 2 * Math.PI);
            context.fill();
            break;
        default:
            break;
    }
}
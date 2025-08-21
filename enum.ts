enum Color {
    Red,
    Green,
    Blue
}

function getMessage(color: Color) {
    switch (color) {
        case Color.Red:
            return "El color es rojo";
        case Color.Green:
            return "El color es verde";
        case Color.Blue:
            return "El color es azul";
        default:
            return "No hay un mensaje para ese color";
    }
}

console.log(getMessage(Color.Red));

// Definimos fuera del componente el objeto de estilos para cada casilla (100x100 píxeles).
// Al estar fuera, no se vuelve a crear en cada renderizado de cada casilla.
const squareStyle = {
    height: "100px",
    width: "100px"
};

// Componente que representa una única casilla interactiva del tablero
export default function Square(props){

    // Manejador local del clic en la casilla antes de avisar al componente padre
    function squareClick(){
        // Solo permitimos jugar si la casilla está vacía ("-"), evitando sobrescribir fichas ya colocadas
        if(props.value === "-"){
            // Ejecuta boardClick (que apunta a appClick en App) pasándole la fila y columna de esta casilla
            props.boardClick(props.rowIndex, props.columnIndex);
        }
    }

    // Renderiza un <button> con tamaño fijo, evento de clic y clase CSS dinámica según esté libre u ocupada
    return <button style={squareStyle} onClick={squareClick}
        // Si está vacía ("-"), aplica la clase "clickable"; si ya tiene ficha, aplica "no_clickable"
        className={props.value === "-" ? "clickable" : "no_clickable"}>
        {props.value}</button>;
}
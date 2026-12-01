// Definimos fuera del componente el objeto de estilos para cada casilla (100x100 píxeles).
// Al estar fuera, no se vuelve a crear en cada renderizado de cada casilla.
const squareStyle = {
    height: "100px",
    width: "100px"
};

// Componente que representa una única casilla interactiva del tablero
export default function Square(props){
    // Renderiza un <button> con el tamaño definido en squareStyle.
    // Al hacer clic, ejecuta la función boardClick (que apunta a appClick en App)
    // pasándole su propia fila (rowIndex) y columna (columnIndex), y muestra su valor actual ("-", "X" o "0").
    return <button style={squareStyle} onClick={() => props.boardClick(props.rowIndex, props.columnIndex)}>
        {props.value}</button>;
}
export default function Board(props){
    return <div>
        {
          // Recorremos cada fila de la matriz 'values' (que viene desde App por props).
          // 'rowValues' es una de las 3 filas (ej. ["-", "-", "-"]) e 'index' es el número de fila (0, 1 o 2).
          props.values.map((rowValues, index)=>{
            // Dentro de cada fila, recorremos sus 3 casillas para crear un botón por cada valor ('value').
            // 'colummnIndex' es la posición de la columna (0, 1 o 2).
            let row = rowValues.map((value, colummnIndex)=>{
              return <button>{value}</button>
            })

            // Devolvemos un <div> que agrupa los 3 botones de esa fila.
            // Al final, se renderizan 3 <div> (uno por fila), formando el tablero de 3x3.
            return <div>{row}</div>
          })
        }
    </div>
}
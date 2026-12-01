
import Square from './Square';

export default function Board(props){
    return <div>
        {
          // Recorremos cada fila de la matriz 'values' (que viene desde App por props).
          // 'rowValues' es una fila (ej. ["-", "-", "-"]) e 'index' es el índice de fila (0, 1 o 2).
          props.values.map((rowValues, index)=>{
            // Dentro de cada fila, recorremos sus 3 casillas para renderizar un componente <Square> por cada 'value'.
            // 'columnIndex' es el índice de la columna (0, 1 o 2).
            let row = rowValues.map((value, columnIndex)=>{
              // 'key' identifica de forma única cada casilla en la lista para que React la rastree bien.
              // 'value' pasa a Square el contenido actual de esa casilla ("-", "X" o "0").
              return <Square key={index + "-" + columnIndex} value={value}/>
            })

            // Devolvemos un <div> por fila con una 'key' única para esa fila, conteniendo los 3 <Square>
            return <div key={"row" + index}>{row}</div>
          })
        }
    </div>
}
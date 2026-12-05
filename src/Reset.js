// Componente de presentación que muestra un botón para reiniciar la partida
export default function Reset(props){
    // Pasamos directamente la referencia a props.resetClick (sin paréntesis)
    // para que React ejecute la función de reinicio de App solo cuando se haga clic
    return <button onClick={props.resetClick}>Reset</button>
}
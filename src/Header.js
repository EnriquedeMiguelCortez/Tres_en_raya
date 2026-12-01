// Componente de presentación que muestra de quién es el turno actual
export default function Header(props){
    return <header className='myheader'>{props.turn}'s turn</header>
}
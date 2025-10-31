import {Link} from 'react-router-dom'

export default function Navbar(){
    return(
        <div>
            <h2>Filmes Cadastro</h2>  
             <div style={{display:'flex', gap:12}}>
             <Link to="/">Início</Link>
             <Link to="/atores/novo">Novo Ator</Link>
             <Link to="/diretores/novo">Novo Diretor</Link>
             <Link to="/elencos/novo">Novo Elenco</Link>
             <Link to="/filmes/novo">Novo Filme</Link>
             <Link to="/generos/novo">Novo Genero</Link>
            </div>    
        </div>
    )
}
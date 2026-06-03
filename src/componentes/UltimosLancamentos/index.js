import styled from 'styled-components'
import voce from '../../imagens/voce.png'
import tesoura from '../../imagens/tesoura.png'
import nemo from '../../imagens/nemo.png'
import homem from '../../imagens/homem.png'
const lancamentos = [
    { nome: 'Até o Último Homem', id: 1, src: homem },
    { nome: 'Procurando Nemo', id: 2, src: nemo },
    { nome: 'Mãos de Tesoura', id: 3, src: tesoura },
    { nome: 'Como eu Era Antes de Você', id: 4, src: voce }
]
const LancamentosContainer = styled.section`
background-color: #111;
padding: 50px 0;
text-align: center;
`
const Titulo = styled.h2`
color: #fff;
font-size: 32px;
`
const Filmes = styled.div`
display: flex;
justify-content: center;
gap: 30px;
flex-wrap: wrap;
`
const FilmeCard = styled.div`
background-color: #fff;
width: 180px;
padding: 20px;

border-radius: 10px;
`
const Capa = styled.img`
width: 100px;
`
function UltimosLancamentos() {
    return (
        <LancamentosContainer>
            <Titulo>Últimos Lançamentos</Titulo>
            <Filmes>
                {lancamentos.map(filme => (
                    <FilmeCard>
                        <Capa src={filme.src} alt={filme.nome} />
                        <p>{filme.nome}</p>
                    </FilmeCard>
                ))}
            </Filmes>
        </LancamentosContainer>
    )
}
export default UltimosLancamentos
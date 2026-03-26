import { useState } from 'react';
import Banner from './componentes/Banner/Banner';
import Formulario from './componentes/formulario';
import Time from './componentes/Time';
import Footer from './componentes/Footer'

function App() {

  const times = [
    {
      nome: 'Programação',
      corPrimaria: '#57C278',
      corSecundaria:  '#D9F7E9'
    },
     {
      nome: 'front-End',
      corPrimaria: '#82CFFA',
      corSecundaria:  '#EBF8FF'
    },
     {
      nome: 'Data Science',
      corPrimaria: '#A6D157',
      corSecundaria:  '#F0F8E2'
    },
     {
      nome: 'Devops',
      corPrimaria: '#E06B69',
      corSecundaria:  '#FDE7EB'
    },
     {
      nome: 'UX e Design',
      corPrimaria: '#DB6EBF',
      corSecundaria:  '#FAE9F5'
    },
     {
      nome: 'Mobile',
      corPrimaria: '#FFBA05',
      corSecundaria:  '#FFF5D9'
    },
     {
      nome: 'Inovaçao e gestão',
      corPrimaria: '#FF8A29',
      corSecundaria:  '#FFEDf'
    }
  ]

  const [colaboradores, setColaboradores] = useState([])

  const aoNovoColaboradorAdicionado = (colaborador) => {
    debugger
    setColaboradores([...colaboradores, colaborador])
  }

  return (
    <div className="App">
      <Banner/>
      <Formulario times={times.map(time => time.nome)} aoColaboradorCadastrado={colaborador => aoNovoColaboradorAdicionado(colaborador)}/>

      {times.map(time  => <Time 
      key={time.nome} 
      nome={time.nome} 
      corPrimaria={time.corPrimaria} 
      corSecundaria={time.corSecundaria}
      colaboradores={colaboradores.filter(colaborador => colaborador.time == time.nome)}
      />)}
     
      <Footer/>
    </div>
  );
}

export default App;

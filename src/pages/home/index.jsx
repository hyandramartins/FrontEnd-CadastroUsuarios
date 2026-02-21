import './style.css'
import { use, useState, useRef } from 'react'
import Lixeira from '../../assets/lixeira.png'
import api from '../../services/api'
import { useEffect } from 'react'

function Home() {

  const [users, setUsers] = useState([])

  const inputName = useRef()
  const inputEge = useRef()
  const inputEmail = useRef()

  async function getUsers() {
    const usersFromApi = await api.get('/usuarios')

    setUsers(usersFromApi.data)

  }

  async function deleteUsers(id) {
    await api.delete(`/usuarios/${id}`)
    getUsers()
  }

  async function createUsers() {
    await api.post('/usuarios', {
      name: inputName.current.value,
      age: parseInt(inputEge.current.value),
      email: inputEmail.current.value
    })
    getUsers()
  }

  useEffect(() => {
    getUsers()
  }, [])

  return (
    <div className="container">
      <form>
        <h1>Cadastrar Usuário</h1>
        <input placeholder="Nome" name='nome' type='text' ref={inputName} />
        <input placeholder="Idade" name='idade' type='number' ref={inputEge} />
        <input placeholder="E-mail" name='email' type='email' ref={inputEmail} />
        <button type='button' onClick={createUsers}>Cadastrar</button>
      </form>

      {users.map(user => (
        <div key={user.id} className='card'>
          <div>
            <p>Nome: <span>{user.name}</span></p>
            <p>Idade: <span>{user.age}</span></p>
            <p>Email: <span>{user.email}</span></p>
          </div>
          <button onClick={() => deleteUsers(user.id)}>
            <img src={Lixeira} />
          </button>
        </div>
      ))}

    </div>
  )
}

export default Home

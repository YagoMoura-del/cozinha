import { useState, useEffect } from 'react'
import styles from './Cardapio.module.css'


function Cardapio() {
  const [pratos, setPratos] = useState([])
  const [carregando, setCarregando] = useState(true)
  

  useEffect(() => {
    fetch('https://www.themealdb.com/api/json/v1/1/filter.php?c=Chicken')
        .then(response => response.json())
        .then(data => {
          setPratos(data.meals)
          setCarregando(false)
        })
    .catch((error) => {
      console.error('Deu ruim na busca:', error)
      setCarregando(false)
    })

  }, [])
  
  if (carregando) {
    return <div className={styles.loading}>Buscando prato...</div>
  }
  
  return (
    <div className={styles.container}>
      <h1>Cardápio do Frangolino 🐔</h1>
      
      <div className={styles.grid}>
        {pratos.map(item => (
          <div key={item.idMeal} className={styles.card}>
            <img src={item.strMealThumb} alt={item.strMeal} />
            <h3>{item.strMeal}</h3>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Cardapio
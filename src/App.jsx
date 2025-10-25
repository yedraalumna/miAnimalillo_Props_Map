import React from 'react'
import { Stack, Typography } from '@mui/material'
import Ficha from './assets/components/Ficha'

//Importamos imágenes desde src/assets
import catImg from './assets/cat-4189697_640.jpg'
import dogImg from './assets/dog.jpg'
import birdImg from './assets/bird.jpg'
import turtleImg from './assets/turtle.jpg'

export default function App() {
  {/*ListItem:*/}
  const animals = [
    { id: 0, animal: 'gato', atribute: 'feliz', imageUrl: catImg, imageSize: 150, description: 'Gato' },
    { id: 1, animal: 'perro', atribute: 'guapo', imageUrl: dogImg, imageSize: 150, description: 'Perro' },
    { id: 2, animal: 'loro', atribute: 'hablador', imageUrl: birdImg, imageSize: 150, description: 'Loro' },
    { id: 3, animal: 'tortuga', atribute: 'perezosa', imageUrl: turtleImg, imageSize: 150, description: 'Tortuga' },
  ]

  return (
    <Stack direction="column" spacing={4} justifyContent="center" alignItems="center" sx={{ minHeight: '100vh', backgroundColor: '#f5f5f5', p: 3 }}>
      <Typography variant="h3" sx={{ color: '#333', textAlign: 'center' }}>Mis animalillos favoritos</Typography>

      {/* Renderizamos varias fichas con map */}
      {animals.map((a) => (
        <Ficha
          key={a.id}
          animal={a.animal}
          atribute={a.atribute}
          imageUrl={a.imageUrl}
          imageSize={a.imageSize}
          description={a.description}
        />
      ))}

      {/* <FormRegistro /> comentado como pide el enunciado */}
    </Stack>
  )
}

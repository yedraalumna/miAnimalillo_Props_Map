//Componente que recibe props: animal, atribute, imageUrl, imageSize, description
import React from 'react'
import { Card, CardContent, Typography, Avatar, Stack } from '@mui/material'

function Ficha({ animal, atribute, imageUrl, imageSize = 120, description }) {
  return (
  
    <Card sx={{ width: '90%', maxWidth: 400, boxShadow: 3, borderRadius: 2, p: 2 }}>

      <CardContent>

        <Stack spacing={2} alignItems="center">

          {/* La imagen se pasa ya importada desde el padre */}
          <Avatar alt={`imagen de ${animal}`} src={imageUrl} sx={{ width: imageSize, height: imageSize }} 
          />

          <Typography variant="h5" textAlign="center">
            {animal}
          </Typography>

          <Typography variant="body1">
            <strong>Atributo:</strong> {atribute}
          </Typography>

          <Typography variant="body2" color="text.secondary" textAlign="center">
            {description}
          </Typography>

        </Stack>
      </CardContent>
    </Card>
  )
}

export default Ficha
import React from 'react'
import { Grid, GridItem, Show } from '@chakra-ui/react'
const App = () => {
  return (
    <Grid templateAreas={{
      base:'"nav" "main"',
      lg:'"nav nav" "aside main"',
    }}>
      <GridItem area='nav' bg='coral'>Nav</GridItem>
      <GridItem area='aside' bg='gold' display={{ base: 'none', lg: 'block' }}>Aside</GridItem>
      <GridItem area='main' bg='dodgerblue'>main</GridItem>
    </Grid>
  )
}

export default App
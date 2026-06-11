import { HStack, Image, Text,Spacer } from '@chakra-ui/react'
import logo from '../../assets/logo.webp'
import { ColorModeButton } from "../../components/ui/color-mode"

const NavBar = () => {
  return (
    <HStack w="100%" p={4}>
        <Image src={logo} boxSize='60px'/>
        <Text>NavBar</Text>
        <Spacer/>
        <ColorModeButton />
    </HStack>
  )
}

export default NavBar
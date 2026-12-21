import { HStack, Image, Input, Spacer, Text } from "@chakra-ui/react";
import logo from "../assets/logo.webp";
import { ColorModeButton } from "./ui/color-mode";

interface Props {
  searchText: string;
  onSearchTextChange: (searchText: string) => void;
}

const NavBar = ({ searchText, onSearchTextChange }: Props) => {
  return (
    <HStack width="100%" padding={4}>
      <Image src={logo} boxSize="60px" />
      <Text>NavBar</Text>
      <Input
        flex={1}
        minWidth={0}
        maxWidth="600px"
        placeholder="Search games..."
        value={searchText}
        onChange={(event) => onSearchTextChange(event.target.value)}
      />
      <Spacer />
      <ColorModeButton />
    </HStack>
  );
};

export default NavBar;
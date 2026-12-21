import {
  FaWindows,
  FaPlaystation,
  FaXbox,
  FaApple,
  FaLinux,
  FaAndroid,
} from "react-icons/fa";

import { MdPhoneIphone } from "react-icons/md";
import { GrGamepad } from "react-icons/gr";
import { BsGlobe } from "react-icons/bs";
import { HStack } from "@chakra-ui/react";
import type { Platform } from "../hooks/useGames";
import type { IconType } from "react-icons";

interface Props {
  platforms: Platform[];
}

const PlatformIconList = ({ platforms }: Props) => {
  const iconMap: { [key: string]: IconType } = {
    pc: FaWindows,
    playstation: FaPlaystation,
    xbox: FaXbox,
    nintendo: GrGamepad,
    mac: FaApple,
    linux: FaLinux,
    ios: MdPhoneIphone,
    web: BsGlobe,
    android: FaAndroid,
  };

  return (
    <HStack marginY={1} color="gray.500">
      {platforms.map((platform) => {
        const PlatformIcon = iconMap[platform.slug];
        if (!PlatformIcon) return null;

        return <PlatformIcon key={platform.id} />;
      })}
    </HStack>
  );
};

export default PlatformIconList;

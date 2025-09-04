import Link from "next/link";
import { FaGithub } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

export default function Socials() {
  return (
    <>
      <Link href="https://leetcode.com/u/hannan9560/" target="_blank">
        <SiLeetcode />
      </Link>
      <Link href="https://github.com/MHtalukder" target="_blank">
        <FaGithub />
      </Link>
    </>
  );
}

import Link from "next/link";
import { FaGithub } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6 py-12">
      <div className="max-w-3xl w-full bg-white shadow-xl rounded-2xl p-8 md:p-12">
        {/* Header */}
        <h1 className="text-3xl font-bold text-gray-800 mb-4">About Me</h1>
        <p className="text-gray-600 leading-relaxed mb-6">
          Hi 👋 I’m{" "}
          <span className="font-semibold text-gray-800">
            Md. Hannan Talukder
          </span>
          , a passionate{" "}
          <span className="text-blue-600">Full-Stack Developer</span> who loves
          building modern applications. Currently, I’m focusing on web and
          mobile app development using{" "}
          <span className="text-green-600">MERN stack</span>, Android, and iOS
          technologies.
        </p>

        {/* Blog Purpose */}
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded mb-6">
          <p className="text-gray-700">
            This blog is a space where I share my journey, write about{" "}
            <span className="font-medium">
              programming, development tips, and real-world projects
            </span>
            . I believe in learning by sharing 🚀.
          </p>
        </div>

        {/* Social Links */}
        <h2 className="text-xl font-semibold text-gray-800 mb-3">
          Connect with Me
        </h2>
        <div className="flex items-center gap-6">
          <Link
            href="https://leetcode.com/u/hannan9560/"
            target="_blank"
            className="text-gray-600 hover:text-orange-500 transition text-3xl"
          >
            <SiLeetcode />
          </Link>
          <Link
            href="https://github.com/MHtalukder"
            target="_blank"
            className="text-gray-600 hover:text-black transition text-3xl"
          >
            <FaGithub />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default About;

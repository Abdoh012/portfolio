export function getNavItemClassName(isActive: boolean) {
  return `${isActive ? "!text-black scale-110" : ""} text-gray-600 hover:text-black hover:scale-110 capitalize w-fit duration-300 cursor-pointer mb-3 md:mb-0`;
}

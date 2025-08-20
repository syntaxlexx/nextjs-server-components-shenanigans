"use client";

// fill prop for next/image: When you want an Image component to fill its parent container,
// the fill prop is very useful. When fill is used, the width and height props are not required
// on the Image component itself. Instead, you define the size of the parent container
// (and ensure it has position: relative) and then use classes like
// w-full h-full object-cover on the Image component to make it fill that parent.

import Image from "next/image";

// const imageLoader = ({
//   src,
//   width,
//   quality,
// }: {
//   src: string;
//   width?: number;
//   quality?: number;
// }) => {
//   return `${src}?w=${width}&q=${quality || 50}`;
// };

const TheImage = ({
  src,
  width = 500,
  height = 200,
  className = "object-contain", // object-cover, object-contain
  priority,
}: {
  src: string;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
}) => {
  return (
    <div className="relative">
      <Image
        src={src}
        alt="placeholder"
        className={className}
        // Do not pass width and height directly to Image when using object-fit and external dimensions  width={width}
        width={width}
        height={height}
        priority={priority}
        // loader={imageLoader}
      />
    </div>
  );
};

export default TheImage;

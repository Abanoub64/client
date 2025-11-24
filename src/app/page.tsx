import Image from "next/image";

const Homepage = () => {
  return (
    <div className=" text-center">
      <div className="relative aspect-3/1 mb-12">
        <Image src="/featured.png" alt="featured product" fill />
      </div>
    </div>
  );
};

export default Homepage;

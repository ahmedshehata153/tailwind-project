import { useState } from "react";
import pic1 from "./assets/img1.png";
import pic2 from "./assets/img2.png";
import pic3 from "./assets/img3.png";
import pic4 from "./assets/img4.png";
import pic5 from "./assets/img5.png";
import pic6 from "./assets/img6.png";
export default function Portofolio() {
  const [pics, setPics] = useState([
    {
      id: 1,
      path: pic1,
    },
    {
      id: 2,
      path: pic2,
    },
    {
      id: 3,
      path: pic3,
    },
    {
      id: 4,
      path: pic4,
    },
    {
      id: 5,
      path: pic5,
    },
    {
      id: 6,
      path: pic6,
    },
  ]);
  const [image, setImage] = useState([
    {
      id: 30,
      path: pic1,
    },
    {
      displayLayer: "hidden",
    },
  ]);
  function overLayShow(img) {
    setImage([
      {
        id: img.id,
        path: img.path,
      },
      {
        displayLayer: "block",
      },
    ]);
  }
  function overlayNone() {
    setImage([
      {
        id: 30,
        path: pic1,
      },
      {
        displayLayer: "hidden",
      },
    ]);
  }
  return (
    <>
      <section className="py-6 relative">
        <div
          onClick={overlayNone}
          className={`fixed px-4 top-0 h-screen bg-[#c2dbfe85] w-full z-50 flex items-center justify-center ${image[1].displayLayer}`}
        >
          <img src={image[0].path} className="w-full md:w-1/2 mt-2.5" alt="" />
        </div>
        <div className="max-w-screen-xl m-auto">
          <div className="container m-auto">
            <div class="title text-[#2c3e50]">
              <h1 className=" text-uppercase  text-center text-[20px] sm:text-[30px] md:text-[39px] font-bold uppercase mb-3">
                portfolio component
              </h1>
              <div className="flex justify-center gap-4">
                <span className="self-center bg-[#2c3e50] h-1 w-[80px]"></span>
                <span className="  flex aligns-center justify-center">
                  <i className="fa-solid fa-star    "></i>
                </span>
                <span className="self-center bg-[#2c3e50] h-1 w-[80px]"></span>
              </div>
            </div>
            <div className="cards px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-6">
              {pics.map((pic) => {
                return (
                  <div
                    className="rounded-[5px] overflow-hidden relative group"
                    onClick={() => {
                      overLayShow(pic);
                    }}
                  >
                    <img src={pic.path} alt="" className="block" />
                    <div className="absolute start-0 end-0 top-0 bottom-0 bg-[#1aba9fd3] opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                      <i className="fa-solid fa-plus text-white absolute start-1/2 top-1/2 text-8xl   -translate-x-1/2 -translate-y-1/2"></i>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}


import avatar from "./assets/avatar.svg";
export default function Home(){
    return (
      <>
        <main className="py-12 bg-[#1abc9c]">
          <div className="max-w-screen-xl mx-auto">
            <div className="container mx-auto flex flex-col items-center">
              <img src={avatar} alt="" className="w-[250px]" />
              <div class="title text-white">
                <h1 className=" text-uppercase  text-center text-[20px] sm:text-[30px] md:text-[39px] font-bold uppercase mb-3">
                  about component
                </h1>
                <div className="flex justify-center gap-4">
                  <span className="self-center bg-white h-1 w-[80px]"></span>
                  <span className="  flex aligns-center justify-center">
                    <i className="fa-solid fa-star"></i>
                  </span>
                  <span className="self-center bg-white h-1 w-[80px]"></span>
                </div>
              </div>
              <p className="text-white mt-4">
                Graphic Artist - Web Designer - Illustrator
              </p>
            </div>
          </div>
        </main>
      </>
    );
}
export default function About() {
  return (
    <>
      <section className="bg-[#1abc9c] py-40">
        <div className="max-w-max-xl m-auto">
          <div className="container m-auto px-5">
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
            <div className="flex gap-20 text-white mt-4 flex-col items-center lg:flex-row lg:justify-center">
              <p className="max-w-[455px]">
                Freelancer is a free bootstrap theme created by Route. The
                download includes the complete source files including HTML, CSS,
                and JavaScript as well as optional SASS stylesheets for easy
                <br className="hidden xl:block" />
                customization.
              </p>
              <p className="max-w-[455px]">
                Freelancer is a free bootstrap theme created by Route. The
                download includes the complete source files including HTML, CSS,
                and JavaScript as well as optional SASS stylesheets for easy
                <br className="hidden xl:block" />
                customization.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

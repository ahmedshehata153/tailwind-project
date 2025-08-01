export default function Footer() {
  return (
    <>
      <footer className=" py-20 bg-[#2c3e50]">
        <div className="max-w-screen-xl  m-auto  ">
          <div className="container m-auto ">
            <div className="grid grid-cols-1 md:grid-cols-2  lg:grid-cols-3 gap-9">
              <div className="col-span-1 text-white text-center ">
                <h2 className="font-semibold mb-1 text-[28px] uppercase">
                  LOCATION
                </h2>
                <h6 className="mb-3">2215 John Daniel Drive</h6>
                <h6>Clark, MO 65243</h6>
              </div>
              <div className=" col-span-1 text-center text-white">
                <h2 className="font-semibold mb-2 text-[28px] uppercase">
                  AROUND THE WEB
                </h2>
                <ul className="list-unstyled flex justify-center gap-3">
                  <li className="">
                    <a
                      href=""
                      className="text-white border-white border-2 border-solid rounded-full w-9 h-9 inline-block relative"
                    >
                      <i className="fa-brands fa-facebook absolute start-1/2 top-1/2 -translate-x-1/2  -translate-y-1/2 "></i>
                    </a>
                  </li>
                  <li>
                    <a
                      href=""
                      className="text-white border-white border-2 border-solid rounded-full w-9 h-9 inline-block relative"
                    >
                      <i className="fa-brands fa-twitter absolute start-1/2 top-1/2 -translate-x-1/2  -translate-y-1/2"></i>
                    </a>
                  </li>
                  <li>
                    <a
                      href=""
                      className="text-white border-white border-2 border-solid rounded-full w-9 h-9 inline-block relative"
                    >
                      <i className="fa-brands fa-linkedin absolute start-1/2 top-1/2 -translate-x-1/2  -translate-y-1/2"></i>
                    </a>
                  </li>
                  <li>
                    <a
                      href=""
                      className="text-white border-white border-2 border-solid rounded-full w-9 h-9 inline-block relative"
                    >
                      <i className="fa-solid fa-globe absolute start-1/2 top-1/2 -translate-x-1/2  -translate-y-1/2"></i>
                    </a>
                  </li>
                </ul>
              </div>
              <div className=" text-center text-white">
                <h2 className="font-semibold mb-1 text-[28px] uppercase">
                  ABOUT FREELANCER
                </h2>
                <h6>
                  Freelance is a free to use, licensed Bootstrap theme created
                  by Route
                </h6>
              </div>
            </div>
          </div>
        </div>
      </footer>
      <div className="bg-[#1a252f] ">
        <p className="text-white py-4 flex justify-center mb-0">
          Copyright © Your Website 2021
        </p>
      </div>
    </>
  );
}

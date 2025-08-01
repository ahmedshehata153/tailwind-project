export default function Contact() {
  return (
    <>
      <section className=" bg-white py-10 ">
        <div className="max-w-screen-xl mx-auto">
          <div className="container mx-auto  px-6  ">
            <div class="title text-[#2c3e50]">
              <h1 className=" text-uppercase  text-center text-[20px] sm:text-[30px] md:text-[39px] font-bold uppercase mb-3">
                contact component
              </h1>
              <div className="flex justify-center gap-4">
                <span className="self-center bg-[#2c3e50] h-1 w-[80px]"></span>
                <span className="  flex aligns-center justify-center">
                  <i className="fa-solid fa-star    "></i>
                </span>
                <span className="self-center bg-[#2c3e50] h-1 w-[80px]"></span>
              </div>
              <form className="mt-30 flex flex-col gap-5 w-full md:w-1/2 md:mx-auto items-center  ">
                <input
                  type="text"
                  name="userName"
                  placeholder="userName"
                  className="w-full p-3 outline-0 border-gray-400 rounded-[5px] border-b-[1px]"
                />
                <input
                  type="text"
                  name="userAge"
                  placeholder="userAge"
                  className="w-full p-3 outline-0 border-gray-400 rounded-[5px] border-b-[1px]"
                />
                <input
                  type="email"
                  name="userEmail"
                  placeholder="userEmail"
                  className="w-full p-3 outline-0 border-gray-400 rounded-[5px] border-b-[1px]"
                />
                <input
                  type="password"
                  name="userPassword"
                  placeholder="userPassword"
                  className="w-full p-3 outline-0 border-gray-400 rounded-[5px] border-b-[1px]"
                />
                <button
                  type="button "
                  className=" px-4 py-2 rounded-[6px] text-white bg-[#1abc9c] self-start "
                >
                  send message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Footer() {

  return (

      <footer className="border-t border-slate-700 bg-slate-900 px-6 py-4">

          <div className="flex flex-col items-center justify-between gap-2 text-sm text-slate-400 md:flex-row">


              <p>

                  © {new Date().getFullYear()} ExpenseAI. All rights reserved.

              </p>


              <div className="flex gap-5">

                  <span className="cursor-pointer hover:text-blue-400">

                      Privacy Policy

                  </span>


                  <span className="cursor-pointer hover:text-blue-400">

                      Terms

                  </span>


                  <span className="cursor-pointer hover:text-blue-400">

                      Support

                  </span>

              </div>


          </div>

      </footer>

  );

}


export default Footer;
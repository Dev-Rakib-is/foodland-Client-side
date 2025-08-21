import { Link } from "react-router-dom";
import { menuLinks, links } from "../data/headerData";

const Footer = () => {
  return (
    <section>
      <div className="container mx-auto">
        <div className="flex justify-between items-center pb-[48px]">
          {/* Logo  */}
          <div>
            <Link to={"/"} className="text-2xl font-normal text-black">
              Foodland<span className="text-orange-500">.</span>
            </Link>
            <p className="text-base font-normal text-black/60 mt-4">
              Lorem ipsum dolor sit amet, consectetuipisicing elit,{" "}
            </p>
          </div>
          <div className="">
            <ul className="flex gap-10">
              {menuLinks.map((item) => (
                <li>
                  <Link to={item.path}>{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <hr className="text-black/10 mb-12" />
        <div className="">
          <div className="">1</div>
          <div className="">2</div>
        </div>
      </div>
    </section>
  );
};

export default Footer;

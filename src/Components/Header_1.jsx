import "../Styles/Header_1.css";
import img from "/logo_hu10547545611738962138.webp";
import { RiArrowDropDownLine } from "react-icons/ri";
import { FiMenu } from "react-icons/fi";
import { useState } from "react";

const Header_1 = () => {
  const [Devops_links, SetDevops_links] = useState(false);
  const [Resources_links, SetResources_links] = useState(false);

  return (
    <div className="Header1_cont">
      <div className="Header1_child">
        {/* Logo */}

        <div className="image_holder">
          <img src={img} alt="" />
        </div>

        {/* Links */}

        <div className="links">
          <ul>
            {/* Dev ops */}

            <li className="Devops">
              <li
                onMouseEnter={() => SetDevops_links(true)}
                // onMouseLeave={() => SetDevops_links(false)}
              >
                Devops <RiArrowDropDownLine className="dropDowns" />
              </li>

              {/* Devops Drop down */}

              {Devops_links && (
                <div
                  onMouseLeave={() => SetDevops_links(false)}
                  className="Devops_Dd"
                >
                  <ul>
                    <li>Devops as a service</li>
                    <li>Managed Devops services</li>
                    <li>Devops On Demand</li>
                  </ul>
                </div>
              )}
            </li>
            <li>AI</li>

            {/* Resources Drop down */}
            <li style={{ position: "relative" }}>
              <li onMouseEnter={() => SetResources_links(true)}>
                Resources <RiArrowDropDownLine className="dropDowns" />
              </li>
              {Resources_links && (
                <div
                  className="Resources_Dd"
                  onMouseLeave={() => SetResources_links(false)}
                >
                  <ul>
                    <li>Webera Devops Flow</li>
                    <li>Value Stream</li>
                    <li>Remote work</li>
                    <li>Container images</li>
                  </ul>
                </div>
              )}
            </li>
            <li>Blog</li>
            <li>About Us</li>
          </ul>
        </div>

        {/* buttons */}
        <div>
          <button className="H1_btn">Contact us</button>
        </div>

        {/* Mobile nav */}

        <div className="Mb_nav">
          <FiMenu className="Header1_nav_icon" />
        </div>
      </div>
    </div>
  );
};

export default Header_1;

import React, { useState } from "react";
import {
  Accordion,
  AccordionItem,
  AccordionItemHeading,
  AccordionItemButton,
  AccordionItemPanel,
  AccordionItemState,
} from "react-accessible-accordion";
import { MdOutlineArrowDropDown } from "react-icons/md";
import "./value.css";
import "../../app.css";
import valueimg from "../../../public/value.png";
import data from "../../utils/accordion";

const Value = () => {
  return (
    <section id="value" className="v-wrapper">
      <div className="paddings innerWidth flexCenter v-container">
        {/* left side */}
        <div className="v-left">
          <div className="image-container">
            <img src={valueimg} alt="" />
          </div>
        </div>
        {/* right side */}
        <div className="flexColStart v-right">
          <span className="orangeText">Our Value</span>
          <span className="primaryText">Value We Give to You</span>
          <span className="secondaryText">
            We always ready to help by providijng the best services for you.
            <br />
            We beleive a good blace to live can make your life better
          </span>

          <Accordion
            className="accordion"
            allowMultipleExpanded={false}
            preExpanded={[0]}
          >
            {data.map((v, i) => (
              <AccordionItem key={i} uuid={i}>
                <AccordionItemState>
                  {({ expanded }) => (
                    <div
                      className={`accordionItem ${
                        expanded ? "expanded" : "collapsed"
                      }`}
                    >
                      <AccordionItemHeading>
                        <AccordionItemButton className="flexCenter accordionButton">
                          <div className="flexCenter icon">{v.icon}</div>
                          <span className="primaryText">{v.heading}</span>
                          <div className="flexCenter icon">
                            <MdOutlineArrowDropDown size={20} />
                          </div>
                        </AccordionItemButton>
                      </AccordionItemHeading>

                      <AccordionItemPanel className="accordionItemPanel">
                        <p className="secondaryText">{v.detail}</p>
                      </AccordionItemPanel>
                    </div>
                  )}
                </AccordionItemState>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default Value;

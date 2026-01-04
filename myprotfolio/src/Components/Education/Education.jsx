import React from "react";
import { FaGraduationCap } from "react-icons/fa";

import './Education.css'
const Education = () => {
    const Card = (props) => {
        return (
            <div className="card design">
                <div className="flex gap-1 border-btm p-bottom-1">
                    <div className="icon-container green-inverse">
                        {props.icon}
                    </div>
                    <h3>{props.title}</h3>
                </div>

                <div className="mt-2">
                    {props.item.map(education => {
                        return (
                            <div className="flex between mt-2">
                                <div>
                                    <span className="sub-text">{education.institute}</span>
                                    <p>{education.subtitle}</p>
                                </div>
                                <div className="list">{education.date}</div>
                            </div>
                        )
                    })}
                </div>

            </div>
        )

    }
    return (
        <section>
            <div className="wrapper p-block-9 border-btm" >
                <div className="text-center">
                    {/* <span className="sub-text overlay-text middle" datatype="Education & work">Education & works</span> */}
                    <h2>
                        My<span className="green-text">Academic & <br />Professional</span> journey
                    </h2>
                </div>
                <div className="mt-5">
                    <Card item={education} title="Education" icon={<FaGraduationCap />
                    } />
                </div>

            </div>
        </section>
    )
}
export default Education;
const education = [
    {
        id: 1,
        institute: "Vedaminds institute",
        subtitle: "web developer",
        date: "2024-2025"
    },
    {
        id: 2,
        institute: " University of Delhi.",
        subtitle: "graduate",
        date: "2020-2023"
    },
    {
        id: 2,
        institute: "Govt Co Ed School",
        subtitle: "high school",
        date: "2019-2020"
    },

]
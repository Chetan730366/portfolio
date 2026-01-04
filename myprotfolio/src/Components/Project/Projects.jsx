import React from "react";
import project1 from '../../assets/project1.png';
import project2 from '../../assets/project2.png';
import project3 from '../../assets/project3.png';
import './projects.css'
import { FaArrowRight } from "react-icons/fa";



const Projects = () => {

    const renderprojectsData = projectsData.map(project => {
        return (
            <div className="card flex gap-5 project" key={project.id} >
                <div className="porject-image">
                    <img src={project.image} />

                </div>
                <div className="project-content">
                    <ul className="flex gap-1">
                        {project.tech.map(technology => {
                            return (
                                <li key={technology.id} className="list">{technology.list}</li>
                            )
                        })}
                    </ul>
                    <h3 className="mt-2">{project.title}</h3>
                    <p className="para">{project.description}</p>
                    <a href="#" className="icon-container border-inverse rotate"> <FaArrowRight /></a>

                </div>


            </div>
        )

    })
    return (
        <section>
            <div className="wrapper p-block-9">
                <div className="flex between gap-4">
                    <div className="text-centent">
                        {/* <span className='sub-text overlay-text' datatype='My portfolio'>My  Portfolio</span> */}
                        <h2>
                            Let's have a  look <br />at<span className='green-text'>My portfolio</span>
                        </h2>
                    </div>
                    <a href='#' className='btn self-end'> View All portfolio</a>
                </div >
                <div className="flex column gap-2 mt-5">
                    {renderprojectsData}
                </div >
            </div>
        </section>
    )
}
export default Projects;

const projectsData = [
    {
        id: 1,
        title: 'Ecommerce Website',
        description: "Build Complete Ecommerce Website using HTML CSS & JavaScript",
        image: project1,
        tech: [
            {
                id: 1,
                list: "html"
            },
            {
                id: 2,
                list: "css"
            },
            {
                id: 3,
                list: "javascript"
            },

        ]
    },
    {
        id: 2,
        title: ' my project',
        description: "Build Complete Ecommerce Website using HTML CSS & JavaScript",
        image: project2,
        tech: [
            {
                id: 1,
                list: "React js"
            },

            {
                id: 2,
                list: "css"
            },
            {
                id: 3,
                list: "javascript"
            },

        ]
    },
    {
        id: 1,
        title: '3d Website ',
        description: "information or Ecommerce Website ",
        image: project3,
        tech: [
            {
                id: 1,
                list: "html"
            },
            {
                id: 2,
                list: "css"
            },
            {
                id: 3,
                list: "javascript"
            },

        ]
    },



]